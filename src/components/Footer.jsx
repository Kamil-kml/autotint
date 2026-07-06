export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div>
          <h3 style={styles.heading}>Auto Tint Pro</h3>
          <p style={styles.text}>
            Professional automotive window tinting using high-quality films for
            comfort, privacy and UV protection.
          </p>
        </div>

        <div>
          <h3 style={styles.heading}>Contact</h3>

          <p style={styles.text}>📍 Loughrea, Co. Galway</p>
          <p style={styles.text}>📞 +353 XX XXX XXXX</p>
          <p style={styles.text}>✉️ info@autotintpro.ie</p>
        </div>

        <div>
          <h3 style={styles.heading}>Opening Hours</h3>

          <p style={styles.text}>Mon – Fri: 9:00 – 18:00</p>
          <p style={styles.text}>Saturday: By Appointment</p>
          <p style={styles.text}>Sunday: Closed</p>
        </div>
      </div>

      <div style={styles.bottom}>
        © {year} Auto Tint Pro • All Rights Reserved
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#080c11",
    marginTop: "80px",
    borderTop: "1px solid rgba(255,255,255,.08)",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "50px 20px",
    display: "grid",
    gap: "30px",
    gridTemplateColumns: "1fr",
  },

  heading: {
    marginBottom: "12px",
    color: "#fff",
  },

  text: {
    color: "#b7c3d0",
    marginBottom: "8px",
    lineHeight: 1.7,
  },

  bottom: {
    textAlign: "center",
    padding: "20px",
    color: "#7f8b98",
    borderTop: "1px solid rgba(255,255,255,.06)",
    fontSize: "14px",
  },
};
