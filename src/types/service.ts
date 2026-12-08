export type SubService =
  | string
  | {
      id?: string;
      name?: string;
      title?: string;
      description?: string;
      items?: Array<string | SubService>;
      subservices?: Array<string | SubService>;
      subServices?: Array<string | SubService>;
    };

export type Service = {
  id: string;
  page?: string[];
  name: string;
  title: string;
  description?: string;
  icon?: string;
  image?: string;
  alt?: string;
  items?: Array<string | SubService>;
  subcategories?: Array<string | SubService>;
  subservices?: Array<string | SubService>;
  subServices?: Array<string | SubService>;
};