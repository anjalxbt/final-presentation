interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "moderator";
  createdAt: Date;
}

interface CreateUserInput {
  name: string;
  email: string;
  role?: "admin" | "user" | "moderator";
}

const users: Map<string, User> = new Map();

export function createUser(input: CreateUserInput): User {
  const id = Math.random().toString(36).substring(2, 15);

  const user: User = {
    id,
    name: input.name,
    email: input.email,
    role: input.role || "user",
    createdAt: new Date(),
  };

  users.set(id, user);
  return user;
}

export function getUserById(id: string): User | undefined {
  return users.get(id);
}

export function updateUserEmail(userId: string, newEmail: string): boolean {
  const user = users.get(userId);
  if (!user) return false;
  user.email = newEmail;
  return true;
}

export function deleteUser(userId: string): boolean {
  return users.delete(userId);
}

export function getAllUsers(): User[] {
  return Array.from(users.values());
}

export function searchUsers(query: string): User[] {
  return Array.from(users.values()).filter((user) =>
    user.name.toLowerCase().includes(query.toLowerCase()),
  );
}
