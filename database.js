// Simple Browser Database using IndexedDB
// No installation required - works directly in the browser!

class UserDatabase {
    constructor() {
        this.dbName = 'LoginDB';
        this.storeName = 'users';
        this.db = null;
    }

    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                this.db = request.result;
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    const objectStore = db.createObjectStore(this.storeName, { keyPath: 'id', autoIncrement: true });
                    objectStore.createIndex('username', 'username', { unique: true });
                    objectStore.createIndex('email', 'email', { unique: false });
                }
            };
        });
    }

    async addUser(username, password, email) {
        const transaction = this.db.transaction([this.storeName], 'readwrite');
        const store = transaction.objectStore(this.storeName);
        const user = {
            username,
            password,
            email,
            createdAt: new Date().toISOString()
        };
        return store.add(user);
    }

    async getUser(username) {
        const transaction = this.db.transaction([this.storeName], 'readonly');
        const store = transaction.objectStore(this.storeName);
        const index = store.index('username');
        return new Promise((resolve, reject) => {
            const request = index.get(username);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async verifyLogin(username, password) {
        const user = await this.getUser(username);
        return user && user.password === password;
    }

    async getAllUsers() {
        const transaction = this.db.transaction([this.storeName], 'readonly');
        const store = transaction.objectStore(this.storeName);
        return new Promise((resolve, reject) => {
            const request = store.getAll();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}

// Initialize and use
const userDB = new UserDatabase();
