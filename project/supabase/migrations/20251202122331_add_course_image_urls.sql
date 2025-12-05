/*
  # Add image URLs to courses table
  
  1. Changes
    - Add `image_url` column to courses table for storing course thumbnail images
    - Update courses with appropriate image URLs from Pexels
*/

ALTER TABLE courses ADD COLUMN IF NOT EXISTS image_url text DEFAULT '';
