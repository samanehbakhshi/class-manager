export interface Student {
  id: string;
  national_code: string | null;
  phone: string | null;
  parent_name: string | null;
  parent_phone: string | null;

  profile: {
    id: string;
    first_name: string;
    last_name: string;
    is_active: boolean;
  };
}
