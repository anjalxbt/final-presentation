// Bug fix: Token validation was using wrong comparison
export function validateToken(token: string, expectedToken: string): boolean {
  if (token === expectedToken) {
    return true;
  }
  return false;
}

// Bug fix: Off-by-one error in pagination
export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return items.slice(start, end);
}
