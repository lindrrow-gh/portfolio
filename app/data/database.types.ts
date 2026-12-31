export type ProjectRow = {
  id: number;
  display_order: number;
  number: string;
  name: string;
  company_id: number | null;
  category: string;
  description: string;
  tags: string[];
  /** Added by supabase/cv-update.sql; missing until it has been applied. */
  highlights?: string[];
  url?: string | null;
  mark: string;
  is_published: boolean;
};

export type ProjectInsert = {
  id?: number;
  display_order?: number;
  number: string;
  name: string;
  company_id?: number | null;
  category: string;
  description: string;
  tags?: string[];
  highlights?: string[];
  url?: string | null;
  mark?: string;
  is_published?: boolean;
};

export type CompanyType = "agency" | "employer" | "client";

export type CompanyRow = {
  id: number;
  name: string;
  company_type: CompanyType;
  address: string | null;
};

export type CompanyInsert = {
  id?: number;
  name: string;
  company_type: CompanyType;
  address?: string | null;
};

export type EmploymentRow = {
  id: number;
  company_id: number;
  display_order: number;
  employment_type: string;
  start_date: string;
  end_date: string | null;
};

export type EmploymentInsert = {
  id?: number;
  company_id: number;
  display_order?: number;
  employment_type: string;
  start_date: string;
  end_date?: string | null;
};

export type EmploymentClientRow = {
  id: number;
  employment_id: number;
  client_company_id: number;
  display_order: number;
  start_date: string;
  end_date: string | null;
};

export type EmploymentClientInsert = {
  id?: number;
  employment_id: number;
  client_company_id: number;
  display_order?: number;
  start_date: string;
  end_date?: string | null;
};

export type PositionRow = {
  id: number;
  employment_id: number;
  display_order: number;
  title: string;
  start_date: string;
  end_date: string | null;
  location: string;
  description: string;
  /** Added by supabase/cv-update.sql; missing until it has been applied. */
  highlights?: string[];
  is_published: boolean;
};

export type PositionInsert = {
  id?: number;
  employment_id: number;
  display_order?: number;
  title: string;
  start_date: string;
  end_date?: string | null;
  location: string;
  description: string;
  highlights?: string[];
  is_published?: boolean;
};

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: ProjectRow;
        Insert: ProjectInsert;
        Update: Partial<ProjectInsert>;
        Relationships: [
          {
            foreignKeyName: "projects_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      companies: {
        Row: CompanyRow;
        Insert: CompanyInsert;
        Update: Partial<CompanyInsert>;
        Relationships: [];
      };
      employments: {
        Row: EmploymentRow;
        Insert: EmploymentInsert;
        Update: Partial<EmploymentInsert>;
        Relationships: [
          {
            foreignKeyName: "employments_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      employment_clients: {
        Row: EmploymentClientRow;
        Insert: EmploymentClientInsert;
        Update: Partial<EmploymentClientInsert>;
        Relationships: [
          {
            foreignKeyName: "employment_clients_employment_id_fkey";
            columns: ["employment_id"];
            isOneToOne: false;
            referencedRelation: "employments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "employment_clients_client_company_id_fkey";
            columns: ["client_company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      positions: {
        Row: PositionRow;
        Insert: PositionInsert;
        Update: Partial<PositionInsert>;
        Relationships: [
          {
            foreignKeyName: "positions_employment_id_fkey";
            columns: ["employment_id"];
            isOneToOne: false;
            referencedRelation: "employments";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
