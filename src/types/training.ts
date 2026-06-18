type Training = {
  id: number;
  type: string;
  start_date: string | Date;
  end_date: string | Date;
  registration_start_date?: string | Date | null;
  registration_end_date?: string | Date | null;
  documents: string[];
  training_phase?: TrainingPhase[];
  interns?: Intern[] | Partial<Intern>[];
  _count?: { interns?: number };
};

type TrainingPhase = {
  id: number;
  name: string;
  start_date: string | Date;
  end_date: string | Date;
  trainingId?: number;
};

// validations response from the system when the save is succefuly , tam akhd el 9oyas