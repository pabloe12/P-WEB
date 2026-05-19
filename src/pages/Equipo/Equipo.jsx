import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Divider,
  Stack,
} from "@mui/material";
import PageContainer from "../../components/common/PageContainer";
import { teamMembers } from "./teamData";
import EmailIcon from "@mui/icons-material/Email";
import BadgeIcon from "@mui/icons-material/Badge";
import BusinessIcon from "@mui/icons-material/Business";
import PersonIcon from "@mui/icons-material/Person";

export default function Equipo() {
  return (
    <PageContainer title="Equipo de Trabajo">
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="body1"
          color="textSecondary"
          sx={{ mb: 3, fontSize: "1.1rem" }}
        >
          Conoce al equipo de profesionales que hacen posible este proyecto.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {teamMembers.map((member) => (
          <Grid item xs={12} sm={6} md={6} lg={3} key={member.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: 4,
                },
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              {/* Imagen del miembro */}
              <CardMedia
                component="img"
                height="250"
                image={member.foto}
                alt={member.nombre}
                sx={{
                  objectFit: "cover",
                  backgroundColor: "#f5f5f5",
                }}
              />

              <CardContent sx={{ flexGrow: 1 }}>
                {/* Rol como chip */}
                <Box sx={{ mb: 2 }}>
                  <Chip
                    icon={<PersonIcon />}
                    label={member.rol}
                    color="primary"
                    variant="outlined"
                    size="small"
                  />
                </Box>

                {/* Nombre */}
                <Typography
                  variant="h6"
                  sx={{
                    mb: 1,
                    fontWeight: "bold",
                    fontSize: "1.1rem",
                  }}
                >
                  {member.nombre}
                </Typography>

                <Divider sx={{ my: 1.5 }} />

                {/* Información detallada */}
                <Stack spacing={1.5}>
                  {/* Matrícula */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <BadgeIcon
                      sx={{ fontSize: 18, color: "primary.main" }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      <strong>Matrícula:</strong>
                    </Typography>
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{ ml: 4, fontFamily: "monospace" }}
                  >
                    {member.matricula}
                  </Typography>

                  {/* Carrera */}
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <BusinessIcon
                      sx={{ fontSize: 18, color: "success.main" }}
                    />
                    <Typography variant="body2" color="textSecondary">
                      <strong>Carrera:</strong>
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ ml: 4 }}>
                    {member.carrera}
                  </Typography>

                  {/* Correo */}
                  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                    <EmailIcon
                      sx={{ fontSize: 18, color: "error.main", mt: 0.5 }}
                    />
                    <Box>
                      <Typography variant="body2" color="textSecondary">
                        <strong>Correo:</strong>
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          wordBreak: "break-all",
                          fontSize: "0.85rem",
                          fontFamily: "monospace",
                        }}
                      >
                        {member.correo}
                      </Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 1 }} />

                  {/* Descripción */}
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{
                      fontStyle: "italic",
                      mt: 1.5,
                      lineHeight: 1.6,
                    }}
                  >
                    {member.descripcion}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
}