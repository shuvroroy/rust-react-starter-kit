use laravel::testing::prelude::*;

#[laravel::test]
async fn the_welcome_page_renders(app: Application) {
    app.get("/")
        .await
        .assert_inertia()
        .component("welcome")
        .equals("frameworkVersion", laravel::VERSION)
        .equals("auth.user", serde_json::Value::Null)
        .equals("sidebarOpen", true);
}
