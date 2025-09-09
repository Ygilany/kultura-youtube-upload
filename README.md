# Kaltura YouTube Upload Automation

![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Playwright](https://img.shields.io/badge/Playwright-v1.55.0-blue?style=for-the-badge&logo=playwright)
![License](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-green?style=for-the-badge)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/ygilany)

This project uses Playwright to automate uploading YouTube video links to https://accessibilityresources.mediaspace.kaltura.com.

## 🛠️ Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Install Playwright browsers:
   ```sh
   npx playwright install
   ```

## 🚀 Usage

1. Edit `youtube_links.ts` and add your YouTube video links to the `youtubeLinks` array.
2. Make sure you are logged in to https://accessibilityresources.mediaspace.kaltura.com in your default browser.
3. Run the script:
   ```sh
   npx ts-node youtube_automation.ts
   ```
4. The script will:
   - Go to the YouTube entry add page
   - Paste each link
   - Prepend "IT3049C - " to the entry name
   - Click save
   - Repeat for all links

**Note:** The script assumes you are already logged in. If not, log in manually when prompted.

## 📝 License

This project is licensed under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License.

[![CC BY-NC-SA 4.0](https://mirrors.creativecommons.org/presskit/buttons/88x31/svg/by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

**You are free to:**
- Share — copy and redistribute the material in any medium or format
- Adapt — remix, transform, and build upon the material

**Under the following terms:**
- Attribution — You must give appropriate credit, provide a link to the license, and indicate if changes were made
- NonCommercial — You may not use the material for commercial purposes
- ShareAlike — If you remix, transform, or build upon the material, you must distribute your contributions under the same license

## 👨‍💻 Author

**Yahya Gilany**
- Website: [yahyagilany.io](https://yahyagilany.io)
- GitHub: [@ygilany](https://github.com/ygilany)

## ☕ Support

If you find this project helpful, consider supporting its development:

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/ygilany)