// The learner's own recordings, stored only in this browser (IndexedDB), keyed by the Tamil text they belong to.
// Nothing is uploaded. If IndexedDB is unavailable, saving fails and listening falls back to the device voice.
const DB_NAME = "tamizh-audio";
const STORE = "recordings";

const key = (text: string) => text.normalize("NFC");

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return open().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const req = work(tx.objectStore(STORE));
        tx.oncomplete = () => { db.close(); resolve(req.result); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      }),
  );
}

export const saveRecording = (text: string, blob: Blob) =>
  run("readwrite", (s) => s.put(blob, key(text))).then(() => undefined);

export const getRecording = (text: string) =>
  run<Blob | undefined>("readonly", (s) => s.get(key(text))).then((b) => b ?? null).catch(() => null);

export const deleteRecording = (text: string) => run("readwrite", (s) => s.delete(key(text))).then(() => undefined);

export const clearRecordings = () => run("readwrite", (s) => s.clear()).then(() => undefined);

export const countRecordings = () => run("readonly", (s) => s.count());

// The Tamil texts that have a saved recording, so the page can mark them as done.
export const listRecordedKeys = () =>
  run<IDBValidKey[]>("readonly", (s) => s.getAllKeys()).then((keys) => new Set(keys.map(String)));
