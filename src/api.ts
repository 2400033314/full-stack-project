import type { User, Product, Order } from './types';

const STORAGE_KEY = 'agrovalue-db';

interface Db {
  users: User[];
  products: Product[];
  orders: Order[];
}

function seedDb(): Db {
  const admin: User = {
    id: 1,
    fullName: 'Platform Admin',
    email: 'admin@example.com',
    password: 'admin',
    role: 'ADMIN'
  };

  return {
    users: [admin],
    products: [],
    orders: []
  };
}

function loadDb(): Db {
  if (typeof window === 'undefined') {
    return seedDb();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const initial = seedDb();
    saveDb(initial);
    return initial;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<Db>;
    return {
      users: parsed.users ?? [],
      products: parsed.products ?? [],
      orders: parsed.orders ?? []
    };
  } catch {
    const initial = seedDb();
    saveDb(initial);
    return initial;
  }
}

function saveDb(db: Db) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function nextId(items: { id: number }[]): number {
  return items.length === 0 ? 1 : Math.max(...items.map(i => i.id)) + 1;
}

export async function login(email: string, password: string) {
  const db = loadDb();
  const user = db.users.find(
    u =>
      u.email.toLowerCase() === email.toLowerCase() &&
      (u.password ?? '') === (password ?? '')
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  return {
    success: true,
    message: 'Logged in',
    data: user
  };
}

export async function register(user: Partial<User>) {
  const db = loadDb();

  if (!user.fullName || !user.email || !user.password || !user.role) {
    throw new Error('Missing required fields');
  }

  const exists = db.users.some(
    u => u.email.toLowerCase() === user.email!.toLowerCase()
  );
  if (exists) {
    throw new Error('Email already registered');
  }

  const newUser: User = {
    id: nextId(db.users),
    fullName: user.fullName,
    email: user.email,
    password: user.password,
    role: user.role,
    location: user.location,
    phoneNumber: user.phoneNumber
  };

  const updated: Db = {
    ...db,
    users: [...db.users, newUser]
  };
  saveDb(updated);

  return {
    success: true,
    message: 'Registered',
    data: newUser
  };
}

export async function fetchProducts() {
  const db = loadDb();
  return db.products;
}

export async function createProduct(farmerId: number, product: Partial<Product>) {
  const db = loadDb();
  const farmer = db.users.find(u => u.id === farmerId);

  if (!farmer) {
    throw new Error('Farmer not found');
  }

  const newProduct: Product = {
    id: nextId(db.products),
    name: product.name ?? 'Untitled product',
    description: product.description ?? '',
    baseCrop: product.baseCrop,
    valueAddedType: product.valueAddedType,
    imageUrl: product.imageUrl,
    pricePerUnit: product.pricePerUnit ?? 0,
    availableQuantity: product.availableQuantity ?? 0,
    farmer
  };

  const updated: Db = {
    ...db,
    products: [...db.products, newProduct]
  };
  saveDb(updated);

  return {
    success: true,
    message: 'Created',
    data: newProduct
  };
}

export async function fetchBuyerOrders(buyerId: number) {
  const db = loadDb();
  return db.orders.filter(o => o.buyer.id === buyerId);
}

export async function fetchFarmerOrders(farmerId: number) {
  const db = loadDb();
  return db.orders.filter(o => o.product.farmer.id === farmerId);
}

export async function fetchAllUsers() {
  const db = loadDb();
  return db.users;
}
