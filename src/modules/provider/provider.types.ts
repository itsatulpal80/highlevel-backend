export type CreateProviderInput = {
  businessName: string;
  serviceCategory: string;
  yearsOfExperience: number;
  address: string;
  bio?: string;
  photoUrl?: string;
};

export type UpdateProviderInput = Partial<CreateProviderInput>;
