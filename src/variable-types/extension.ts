export interface Extension {
  id: string;
  name: string;
  description: string;
  releaseYear: number;
  image: string; // URL to the image
  category: string;
};

export interface Category {
  id: string;
  name: string;
};