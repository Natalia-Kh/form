export interface Tag {
  text: string;
}

export interface Account {
  id: string;
  tags: Tag[];
  recordType: RecordType;
  login: string;
  password: string | null;
}
export interface AccountError {
  tags: string;
  login: string;
  password: string;
}

export enum RecordType {
  LOCAL = "local",
  LDAP = "ldap",
}
