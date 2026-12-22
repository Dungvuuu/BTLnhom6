export function renderNavbar() {
  document.getElementById("navbar").innerHTML = `
    <nav class="navbar navbar-expand-md navbar-dark px-3">
      <a class="navbar-brand" href="index.html">💸 Tiền Đi Đâu Rồi?</a>
      <div class="navbar-nav ms-auto">
        <a class="nav-link" href="dashboard.html">Tổng quan</a>
        <a class="nav-link" href="transactions.html">Giao dịch</a>
        <a class="nav-link" href="categories.html">Danh mục</a>
        <a class="nav-link" href="reports.html">Báo cáo</a>
        <a class="nav-link" href="profile.html">Hồ sơ</a>
      </div>
    </nav>`;
}
renderNavbar();
