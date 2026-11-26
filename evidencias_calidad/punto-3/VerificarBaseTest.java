import java.io.*;
import java.nio.file.*;
import java.sql.*;
import java.util.Properties;

/** Solo consulta metadatos. No crea tablas ni imprime credenciales. */
class VerificarBaseTest {
    public static void main(String[] args) throws Exception {
        Properties config = new Properties();
        try (var reader = Files.newBufferedReader(Path.of("src/main/resources/application.properties"))) {
            config.load(reader);
        }
        try (Connection c = DriverManager.getConnection("jdbc:mysql://localhost:3306/withoutdb_test",
                config.getProperty("spring.datasource.username"), config.getProperty("spring.datasource.password"))) {
            c.setReadOnly(true);
            try (var st = c.createStatement(); var rs = st.executeQuery("SELECT DATABASE()")) {
                rs.next();
                if (!"withoutdb_test".equals(rs.getString(1))) throw new IllegalStateException("Destino rechazado");
                System.out.println("Conexion verificada: localhost:3306/withoutdb_test");
            }
            try (var st = c.createStatement(); var rs = st.executeQuery(
                    "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'withoutdb_test'")) {
                rs.next();
                System.out.println("Tablas presentes en withoutdb_test: " + rs.getInt(1));
            }
        } catch (SQLException e) {
            System.err.println("No se pudo verificar MySQL. SQLState=" + e.getSQLState() + "; codigo=" + e.getErrorCode());
            System.exit(1);
        }
    }
}
