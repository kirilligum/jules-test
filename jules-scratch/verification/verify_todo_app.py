from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("http://localhost:3000")

        # Add a new todo
        input_field = page.get_by_placeholder("Add a new todo")
        input_field.fill("My first todo")
        page.get_by_role("button", name="Add").click()

        # Add another todo
        input_field.fill("My second todo")
        page.get_by_role("button", name="Add").click()

        # Toggle the first todo
        todo_item = page.get_by_text("My first todo")
        todo_item.click()

        # Assert that the first todo is marked as completed
        expect(todo_item.locator("..")).to_have_css("text-decoration", "line-through solid rgb(51, 51, 51)")


        # Take a screenshot
        page.screenshot(path="jules-scratch/verification/verification.png")

        browser.close()

run()
