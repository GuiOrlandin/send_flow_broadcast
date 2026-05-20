import { FirebaseError } from 'firebase/app'

export function getFirebaseAuthErrorCode(error: unknown): string | undefined {
  if (error instanceof FirebaseError) {
    return error.code
  }

  return undefined
}
