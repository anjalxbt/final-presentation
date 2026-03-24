
interface User {}

interface CreateUserInput {}

const users: Map<string, User> = new Map();

export function createUser(input: CreateUserInput): User {}

export function getUserById(id: string): User | undefined {}

export function updateUserEmail(userId: string, newEmail: string): boolean {}

export function deleteUser(userId: string): boolean {}

export function getAllUsers(): User[] {}

export function searchUsers(query: string): User[] {}
