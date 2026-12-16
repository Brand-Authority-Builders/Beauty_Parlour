export type ServiceSubService = {
  id?: string;
  service_id?: string;
  parent_id?: string | null;
  name?: string;
  title?: string;
  description?: string;
  items?: SubService[];
  subservices?: SubService[];
  subServices?: SubService[];
};

export type SubService = string | ServiceSubService;

export type Service = {
  id: string;
  page?: string[];
  name: string;
  title: string;
  description?: string;
  processDescription?: string;
  icon?: string;
  image?: string;
  alt?: string;
  items?: SubService[];
  subcategories?: SubService[];
  subservices?: SubService[];
  subServices?: SubService[];
};
