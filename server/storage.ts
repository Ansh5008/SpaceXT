// No persistent storage needed for this application
// All data comes from NASA DONKI API in real-time

export interface IStorage {}

export class MemStorage implements IStorage {
  constructor() {}
}

export const storage = new MemStorage();
