export interface Profile {
  id: number;
  full_name: string;
  headline: string;
  bio: string | null;
  linkedin_url: string;
  avatar_url: string | null;
  updated_at?: string | null;
}

export interface Project {
  id: string;
  title: string;
  short_description: string;
  tech_stack: string[];
  github_url: string | null;
  live_url: string | null;
  cover_image_url: string | null;
  featured: boolean;
  display_order: number;
  created_at: string;
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type GenericRelationship = {
  foreignKeyName: string;
  columns: string[];
  isOneToOne?: boolean;
  referencedRelation: string;
  referencedColumns: string[];
};

export type Database = {
  public: {
    Tables: {
      profile: {
        Row: {
          id: number;
          full_name: string;
          headline: string;
          bio: string | null;
          linkedin_url: string;
          avatar_url: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: number;
          full_name?: string;
          headline?: string;
          bio?: string | null;
          linkedin_url?: string;
          avatar_url?: string | null;
          updated_at?: string | null;
        };
        Update: {
          id?: number;
          full_name?: string;
          headline?: string;
          bio?: string | null;
          linkedin_url?: string;
          avatar_url?: string | null;
          updated_at?: string | null;
        };
        Relationships: GenericRelationship[];
      };
      projects: {
        Row: {
          id: string;
          title: string;
          short_description: string;
          tech_stack: string[];
          github_url: string | null;
          live_url: string | null;
          cover_image_url: string | null;
          featured: boolean;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          short_description: string;
          tech_stack?: string[];
          github_url?: string | null;
          live_url?: string | null;
          cover_image_url?: string | null;
          featured?: boolean;
          display_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          short_description?: string;
          tech_stack?: string[];
          github_url?: string | null;
          live_url?: string | null;
          cover_image_url?: string | null;
          featured?: boolean;
          display_order?: number;
          created_at?: string;
        };
        Relationships: GenericRelationship[];
      };
      [key: string]: {
        Row: Record<string, unknown>;
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
        Relationships: GenericRelationship[];
      };
    };
    Views: {
      [key: string]: {
        Row: Record<string, unknown>;
        Insert: Record<string, unknown>;
        Update: Record<string, unknown>;
        Relationships: GenericRelationship[];
      };
    };
    Functions: {
      [key: string]: {
        Args: Record<string, unknown>;
        Returns: unknown;
      };
    };
  };
};
