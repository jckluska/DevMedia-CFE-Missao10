from playwright.sync_api import sync_playwright
import os

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()
    # Construct an absolute path to the HTML file
    file_path = os.path.abspath('index.html')
    page.goto(f'file://{file_path}')

    # Click the first accordion element and take a screenshot
    accordion = page.locator('.sanfona-fechada').first
    accordion.click()
    page.wait_for_timeout(500) # Wait for animation
    page.screenshot(path='jules-scratch/verification/accordion-open.png')

    # Click the accordion again to close it and take another screenshot
    accordion.click()
    page.wait_for_timeout(500) # Wait for animation
    page.screenshot(path='jules-scratch/verification/accordion-closed.png')

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
