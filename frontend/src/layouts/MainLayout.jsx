// layouts/MainLayout.jsx
import Header from "../components/Header";
import Footer from "../components/Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Header />

      {/* Page Content */}
      <main className="min-h-[calc(100vh-64px)]">
        {children}
      </main>

      <Footer />
    </>
  );
};

export default MainLayout;
