# Editing the Espacio Diseño website

The website's text, photos, products, jobs and testimonials are all edited in **Sanity Studio**, a website for editing content. You don't need to touch any code.

## Signing in

Open the Studio at https://cms-6mz.pages.dev and sign in with the account your invitation was sent to.

## How a change reaches the website

1. **Edit.** Every change saves itself as a **draft** straight away. Drafts never appear on the website, but you can see them in the **Preview** (below).
2. **Publish.** Press **Publish** (bottom right) when you're happy. To undo unpublished edits instead, use **Discard changes** in the menu next to it.
3. **Wait a few minutes.** Publishing starts a rebuild of the website. Your change is live a few minutes later, so refresh the page after that.

Each document keeps a history, so earlier versions can be restored: click **Published** at the top of the form, then open the **•••** menu at the top right and choose **History**.

## Seeing your changes before you publish

Click **Preview** at the top of Studio. The website is on the left, with your drafts in it, and the document you're editing is on the right. The preview updates as you type.

- **To edit some text,** click it in the preview and its field opens on the right. If it doesn't, click again. Clicking a photo opens its alt text, just below the photo itself; some, such as page banners and product photos, can't be clicked.
- **To use a button or link instead of editing it,** turn off **Edit** at the top left. The menu works either way.
- **To go to another page,** use the menu and links in the preview, or open a document and click a page under **Used on** at its top.
- **To edit something else on the page,** close the document on the right to see the list of documents on this page. Articles and product categories don't open by themselves, so click their text or pick them from that list.
- **"Showing the last version that worked"** means a required photo or text is empty. Fill it in and the preview catches up.
- **The menu and footer** show what's published, not your drafts.
- **The contact form** shows its thank-you message in the preview but doesn't send anything.

## Where things are

| In Studio                                        | What it controls                                                                                                                                                                                                                     |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Site Settings**                                | Contact details, social links and footer text. Also the "Book a consultation" banner, the contact form's button, its "How did you hear about us?" options and thank-you message, and how the site looks when shared on social media. |
| **Pages**                                        | One item per page: Home, About, Services, Portfolio, Products, Insights, Careers, Contact and the "Page not found" page. Each holds that page's headings, text and photos, in tabs along the top.                                    |
| **Editorial → Posts**                            | The articles on the Insights page.                                                                                                                                                                                                   |
| **Editorial → Projects**                         | The projects on the Portfolio page.                                                                                                                                                                                                  |
| **Catalogue → Products**                         | The products. The newest is shown first.                                                                                                                                                                                             |
| **Catalogue → Categories**                       | The product categories. A category's title is also its name in the site menu and its page's heading.                                                                                                                                 |
| **Catalogue → Tags**                             | The product tags: short labels, such as Ergonomic, that visitors use as filters on the Products page. Renaming a tag updates every product that uses it, and deleting one (**Delete anyway**) takes it off all of them.              |
| **Catalogue → Services**                         | The services on the Services page. Tick **Highlight on Home page** to show one on the Home page too.                                                                                                                                 |
| **Clients & Testimonials → Clients**             | The client logos on the Home page.                                                                                                                                                                                                   |
| **Clients & Testimonials → Client Testimonials** | The client quotes on the Home page, in **Display order** (lowest number first). Staff quotes are on the **Careers Page** instead.                                                                                                    |

Most fields have a short note under them saying where they appear.

## Writing tips

- **Paragraphs:** in quotes and other plain text boxes, leave a blank line between paragraphs.
- **Line breaks in headings:** where a field says "each line here is a line on the page", press Enter where the line should break.
- **Bold and italic:** fields called **Text** have Bold and Italic buttons. Use them sparingly.
- **Search & sharing:** most pages have this tab. The title and description are what search engines and social media show. The share image is the picture that appears when someone posts a link to the page.

## Photos

- **Alt text:** describe what the photo shows for people who can't see it, for example "Open-plan office with green acoustic panels". Don't start with "Image of". Photos used only as backgrounds have no alt text field, because screen readers skip them.
- **Size:** about 2,000 pixels wide is plenty. Most photos are shrunk automatically, but page banners and backgrounds are shown as uploaded, so a very large file there slows the page down.
- **Site icon:** the small logo in browser tabs, Google results and phone home screens is in Site Settings → **Search & sharing**. Use a square PNG, at least 512 × 512 pixels, with a solid background. Browsers can keep showing the old icon for a while after you change it.
- **Focus point:** banners, cards and the round testimonial photos are cut to fit their shape. To choose what stays in view, open the photo's crop tool in Studio and drag the circle onto what matters, such as a face; the frame around the photo trims its edges. Without a focus point, the site uses its usual position.
- **Home page video:** when the video changes, change its **Video still image** too.

## Things to leave as they are

- **The five product categories in the site menu** (Desking, Panels, Seating, Storage and Custom). The menu links to their addresses, so Studio locks their slugs and has no Delete or Unpublish for them. Their titles and photos can change freely.
- **The menu's layout,** the contact form's field labels, and button behaviour are part of the website's code. Ask your web developer if any of these need to change.

## Common tasks

- **Add a job opening:** Pages → Careers Page → **Open positions** tab → Jobs → **Add item**. Give the job title, department and the link to the job post. LinkedIn, JobStreet and Indeed links are labelled automatically. When there are no jobs, the page shows the "no jobs" message instead.
- **Add a product:** Catalogue → Products → **+**. Pick its category, add tags (visitors use them as filters on the Products page; pick a suggestion as you type, or choose **Create** to add a new tag), a photo with alt text, and optionally a description, which shows when someone opens the product.
- **Add a client testimonial:** Clients & Testimonials → Client Testimonials → **+**. Give it a **Display order** number to place it among the others.
- **Change an advantage icon on the Services page:** Pages → Services Page → **Advantages** tab → open the advantage → click one of the suggested icons in the grid. For any other icon, use the link under the grid to find one among Font Awesome's free solid icons (version 6), then type its name in the box, for example `couch`, and press Enter. You can also paste the code Font Awesome copies for an icon. If Font Awesome has no free solid icon by that name, the icon stays as it was.

## Getting help

If something looks wrong on the website after publishing, check the change in Studio first. A field might be empty, or the change might still be a draft. If it still looks wrong, contact your web developer.
