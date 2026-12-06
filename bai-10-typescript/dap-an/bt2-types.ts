// Bản types.ts sau khi làm bài tập 2: LoginData có thêm rememberMe?
export interface LoginData {
  readonly email: string;
  password: string;
  rememberMe?: boolean;
}
