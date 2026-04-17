import {
  Box, Button, Heading, HStack, VStack, Text, Badge,
  Spinner, IconButton, useToast, Alert, AlertIcon,
  AlertTitle, AlertDescription, Menu, MenuButton,
  MenuList, MenuItem,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { listarMedicoes, deletarMedicao } from "../services/medicoes";
import { classificar, formatarData } from "../utils/glicemia";
import { exportarPdf } from "../utils/exportarPdf";
import { useLimites } from "../hooks/useLimites";

const MOMENTOS = {
  jejum: "Jejum",
  pre_refeicao: "Pré-refeição",
  pos_refeicao: "Pós-refeição",
  antes_dormir: "Antes de dormir",
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const { limites } = useLimites();
  const [medicoes, setMedicoes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  async function carregar() {
    setCarregando(true);
    const { data, error } = await listarMedicoes();
    if (!error) setMedicoes(data ?? []);
    setCarregando(false);
  }

  useEffect(() => { carregar(); }, []);

  async function handleDeletar(id) {
    const { error } = await deletarMedicao(id);
    if (error) {
      toast({ title: "Erro ao excluir.", status: "error", duration: 3000 });
    } else {
      setMedicoes((prev) => prev.filter((m) => m.id !== id));
    }
  }

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  const ultima = medicoes[0];
  const alertaAtivo = ultima && (ultima.valor < limites.hipo || ultima.valor > limites.hiper);

  return (
    <Box minH="100vh" bg="blue.50" p={4}>
      <Box maxW="600px" mx="auto">
        <HStack justify="space-between" mb={4}>
          <Heading size="md" color="blue.600">GlicoTrack</Heading>
          <Menu>
            <MenuButton as={Button} size="sm" variant="outline">Menu</MenuButton>
            <MenuList>
              <MenuItem onClick={() => navigate("/graficos")}>Gráficos</MenuItem>
              <MenuItem onClick={() => navigate("/configuracoes")}>Configurações</MenuItem>
              <MenuItem onClick={() => exportarPdf(medicoes, user?.email)}>Exportar PDF</MenuItem>
              <MenuItem onClick={handleLogout} color="red.500">Sair</MenuItem>
            </MenuList>
          </Menu>
        </HStack>

        {alertaAtivo && (
          <Alert
            status={ultima.valor < limites.hipo ? "error" : "warning"}
            rounded="xl"
            mb={4}
          >
            <AlertIcon />
            <Box>
              <AlertTitle>
                {ultima.valor < limites.hipo ? "Hipoglicemia detectada!" : "Hiperglicemia detectada!"}
              </AlertTitle>
              <AlertDescription fontSize="sm">
                Última leitura: {ultima.valor} mg/dL — consulte seu médico se necessário.
              </AlertDescription>
            </Box>
          </Alert>
        )}

        <Button
          colorScheme="blue"
          w="full"
          size="lg"
          mb={6}
          onClick={() => navigate("/nova-leitura")}
        >
          + Registrar Medição
        </Button>

        {carregando ? (
          <Box textAlign="center" py={10}><Spinner color="blue.500" size="lg" /></Box>
        ) : medicoes.length === 0 ? (
          <Box bg="white" rounded="xl" p={8} textAlign="center" shadow="sm">
            <Text color="gray.400">Nenhuma medição registrada ainda.</Text>
          </Box>
        ) : (
          <VStack spacing={3}>
            {medicoes.map((m) => {
              const { label, color } = classificar(m.valor, limites);
              return (
                <Box key={m.id} bg="white" rounded="xl" shadow="sm" p={4} w="full">
                  <HStack justify="space-between">
                    <HStack spacing={3}>
                      <Badge colorScheme={color} fontSize="lg" px={3} py={1} rounded="md">
                        {m.valor} mg/dL
                      </Badge>
                      <VStack align="start" spacing={0}>
                        <Text fontSize="xs" fontWeight="bold" color={`${color}.600`}>{label}</Text>
                        {m.momento_dia && (
                          <Text fontSize="xs" color="gray.500">{MOMENTOS[m.momento_dia]}</Text>
                        )}
                      </VStack>
                    </HStack>
                    <IconButton
                      aria-label="Excluir"
                      icon={<Text>✕</Text>}
                      size="sm"
                      variant="ghost"
                      colorScheme="red"
                      onClick={() => handleDeletar(m.id)}
                    />
                  </HStack>
                  <Text fontSize="xs" color="gray.400" mt={1}>{formatarData(m.medido_em)}</Text>
                  {m.sintomas && <Text fontSize="sm" mt={1} color="orange.600">⚠ {m.sintomas}</Text>}
                </Box>
              );
            })}
          </VStack>
        )}
      </Box>
    </Box>
  );
}
