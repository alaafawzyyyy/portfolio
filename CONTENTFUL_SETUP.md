# Contentful Setup Guide

This portfolio uses **Contentful** as its headless CMS. Follow these steps to configure it.

---

## 1. Create a Contentful Account

Sign up at [contentful.com](https://www.contentful.com) (free tier is sufficient).

---

## 2. Create a New Space

In your Contentful dashboard, create a new space (e.g. "Portfolio").

---

## 3. Create Content Models

Create the following content types exactly as specified:

### `personalInfo`
| Field ID | Name | Type | Required |
|---|---|---|---|
| `name` | Full Name | Short text | ✅ |
| `role` | Job Title / Role | Short text | ✅ |
| `tagline` | Tagline | Short text | ✅ |
| `bio` | Bio | Long text | ✅ |
| `location` | Location | Short text | ✅ |
| `availability` | Availability Status | Short text | ✅ |
| `avatarImage` | Avatar Image | Media (image) | ✅ |
| `resumeFile` | Resume PDF | Media | ❌ |

### `skillCategory`
| Field ID | Name | Type | Required |
|---|---|---|---|
| `categoryName` | Category Name | Short text | ✅ |
| `order` | Display Order | Integer | ✅ |
| `skills` | Skills | Short text, list | ✅ |

### `project`
| Field ID | Name | Type | Required |
|---|---|---|---|
| `title` | Project Title | Short text | ✅ |
| `slug` | Slug | Short text (unique) | ✅ |
| `description` | Short Description | Short text | ✅ |
| `longDescription` | Long Description | Long text | ❌ |
| `coverImage` | Cover Image | Media (image) | ✅ |
| `techStack` | Tech Stack | Short text, list | ✅ |
| `liveUrl` | Live URL | Short text | ❌ |
| `githubUrl` | GitHub URL | Short text | ❌ |
| `featured` | Featured | Boolean | ✅ |
| `order` | Display Order | Integer | ✅ |

### `experience`
| Field ID | Name | Type | Required |
|---|---|---|---|
| `company` | Company Name | Short text | ✅ |
| `role` | Role / Title | Short text | ✅ |
| `startDate` | Start Date | Date & time | ✅ |
| `endDate` | End Date | Date & time | ❌ |
| `current` | Currently Working Here | Boolean | ✅ |
| `description` | Description | Long text | ✅ |
| `achievements` | Key Achievements | Short text, list | ✅ |
| `technologies` | Technologies Used | Short text, list | ✅ |
| `companyLogo` | Company Logo | Media (image) | ❌ |
| `order` | Display Order | Integer | ✅ |

### `socialLink`
| Field ID | Name | Type | Required |
|---|---|---|---|
| `platform` | Platform Name | Short text | ✅ |
| `url` | URL | Short text | ✅ |
| `icon` | Icon Name | Short text | ✅ |
| `order` | Display Order | Integer | ✅ |

> **Icon values**: Use lowercase platform names: `github`, `linkedin`, `twitter`, `email`, `website`

---

## 4. Get API Keys

Go to **Settings → API keys** in your Contentful space.

- **Space ID** – found in API keys section
- **Content Delivery API token** – for production use

---

## 5. Set Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your credentials:

```env
CONTENTFUL_SPACE_ID=xxxxxxxxxxxxxxxx
CONTENTFUL_ACCESS_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 6. Add Content

Create at least one entry for each content type before running the app. Start with `personalInfo` since it's required.

---

## 7. Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Add the same environment variables in your Vercel project settings under **Settings → Environment Variables**.

---

## EmailJS Setup (Contact Form)

1. Sign up at [emailjs.com](https://www.emailjs.com)
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template with variables: `{{from_name}}`, `{{from_email}}`, `{{subject}}`, `{{message}}`
4. Add to `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```
