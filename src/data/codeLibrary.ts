import raw from './codeLibrary.generated.json';

export interface CodeSample {
  id: string;
  lang: string;
  title: string;
  desc: string;
  code: string;
}

export const codeLibrary = raw as CodeSample[];
