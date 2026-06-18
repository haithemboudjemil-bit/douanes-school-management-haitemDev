type Intern = {
  id: number;
  firstname: string;
  middlename?: string | null;
  lastname: string;
  birthdate?: string | Date | null;
  birth_wilaya?: number | null;
  sex?: Boolean | null;
  ad_hoc?: string | null;
  photo?: string | null;
  blood_type?: number | null;
  height?: number | null;
  weight?: number | null;
  sports?: string[] | null;
  family_situation?: number | null;
  diplomas_and_qualifications?: string[] | null;
  national_service_situation?: number | null;
  personal_phone_number?: string | null;
  personal_fix_number?: string | null;
  email?: string | null;
  status?: number | null;
  registration_status: number;
  training_id?: number | null;
  
  training?: Training;
  documents?: InternDocument[];
  clothingMeasurement?: ClothingMeasurementsInput[] ;
};
