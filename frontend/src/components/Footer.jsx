const Footer = () => {
    return (
      <footer style={styles.footer}>
        <p>© {new Date().getFullYear()} E-Commerce. All rights reserved.</p>
      </footer>
    );
  };
  
  const styles = {
    footer: {
      textAlign: "center",
      padding: "1rem",
      background: "#222",
      color: "#fff",
      marginTop: "2rem"
    }
  };
  
  export default Footer;
  