type InternDocument = {
  id: number;
  name: string;
  path: string;
  valid: boolean;

  intern_id: number | null;
  intern?: Intern;
};
