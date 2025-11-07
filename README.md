# Supabase Storage Example

A Next.js application that demonstrates file storage and management using Supabase Storage. This example showcases how to create buckets, upload files, and manage file permissions with a clean, modern UI.

## Features

- 🗂️ Create and manage storage buckets
- 📤 Upload files to Supabase Storage
- 🔒 Set bucket visibility (public/private)
- 🎯 Upload files to buckets by MIME types (images, PDFs, text)
- 🎨 Modern UI built with Radix UI and Tailwind CSS
- ⚡ Integrated with Supabase Storage

## Prerequisites

- Node.js 20.14 or later
- npm or yarn
- Supabase account
- Supabase project with Storage enabled

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/supabase-storage-example.git
   cd supabase-storage-example
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory and add your Supabase credentials:

   ```
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   SUPABASE_SERVICE_ROLE_SECRET=your-supabase-service-role-secret
   ```

4. **Start the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## Usage

1. **Create a new bucket**

   - Click on "Create Bucket"
   - Enter a bucket name
   - Set visibility (public/private)
   - Select allowed MIME types
   - Click "Create"
   - After creation, you will see the bucket in the list

2. **Upload files**

   - Select a bucket from the list
   - Click on "Choose File"
   - Select files from your device
   - Click on Upload button
   - After upload is complete, you will see the file in the list under the bucket name
   - You can also create a folder inside the bucket and upload files to it by specifying the folder path in the textbox (e.g. public/images/avatar)

3. **Manage files**
   - View files in each bucket (Only the files at the root of the bucket are listed. The files in the folders inside the bucket will not be listed.)
   - Click on "Generate URL" to generate a URL for the file in public or private buckets
   - Download or delete files

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.com/) - Backend as a Service
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible UI components
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript

## Project Structure

```
src/
├── app/                    # App router pages
│   ├── api/                # API routes
│   │   ├── upload/         # File upload endpoint
│   │   └── bucket/         # Bucket management endpoints
│   └── page.tsx            # Main page component
├── lib/
│   ├── components/         # Reusable components
│   │   ├── Bucket.tsx      # Bucket component
│   │   ├── BucketList.tsx  # Bucket list component
│   │   └── ...
│   └── ...
└── ...
```

## Environment Variables

| Variable                       | Description                       |
| ------------------------------ | --------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`     | Your Supabase project URL         |
| `SUPABASE_SERVICE_ROLE_SECRET` | Your Supabase service role secret |

## Note About This Example

This is an example application created to demonstrate Supabase Storage integration with Next.js. Please note that:

- The code is simplified for demonstration purposes
- It may not follow all production-grade best practices for error handling, state management, or performance optimization
- The UI/UX is kept basic to focus on core functionality
- Security considerations should be reviewed before using this in a production environment

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
