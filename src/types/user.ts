export interface User {
  id: number
  firstName: string
  lastName: string
  maidenName?: string
  age: number
  gender: string
  email: string
  phone: string
  username: string
  birthDate: string
  image: string
  address?: {
    address: string
    city: string
    state: string
    stateCode: string
    postalCode: string
    country: string
  }
  company?: {
    department: string
    name: string
    title: string
  }
  role?: string
}

export interface UsersResponse {
  users: User[]
  total: number
  skip: number
  limit: number
}
