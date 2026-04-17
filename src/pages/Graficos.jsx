import {
  Box, Heading, HStack, Button, Select, Text, Spinner, VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ReferenceLine, Legend,
} from "recharts";
import { listarMedicoes } from "../services/medicoes";
import { formatarDia } from "../utils/glicemia";
import { useLimites } from "../hooks/useLimites";

const PERIODOS = [
  { value: 7, label: "7 dias" },
  { value: 14, label: "14 dias" },
  { value: 30, label: "30 dias" },
];

function filtrarPorPeriodo(medicoes, dias) {
  const corte = new Date();
  corte.setDate(corte.getDate() - dias);
  return medicoes
    .filter((m) => new Date(m.medido_em) >= corte)
    .map((m) => ({ ...m, dia: formatarDia(m.medido_em) }))
    .reverse();
}

function media(arr) {
  if (!arr.length) return 0;
  return Math.round(arr.reduce((s, m) => s + m.valor, 0) / arr.length);
}

export default function Graficos() {
  const navigate = useNavigate();
  const { limites } = useLimites();
  const [todas, setTodas] = useState([]);
  const [periodo, setPeriodo] = useState(7);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    listarMedicoes({ limite: 500 }).then(({ data }) => {
      setTodas(data ?? []);
      setCarregando(false);
    });
  }, []);

  const dados = filtrarPorPeriodo(todas, periodo);
  const med = media(dados);

  return (
    <Box minH="100vh" bg="blue.50" p={4}>
      <Box maxW="700px" mx="auto">
        <HStack justify="space-between" mb={6}>
          <Heading size="md" color="blue.600">Gráficos</Heading>
          <Button size="sm" variant="ghost" onClick={() => navigate("/dashboard")}>Voltar</Button>
        </HStack>

        <HStack mb={4}>
          <Select
            maxW="150px"
            value={periodo}
            onChange={(e) => setPeriodo(Number(e.target.value))}
            bg="white"
          >
            {PERIODOS.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </Select>
          {!carregando && dados.length > 0 && (
            <Text fontSize="sm" color="gray.500">
              Média: <strong>{med} mg/dL</strong> · {dados.length} medições
            </Text>
          )}
        </HStack>

        {carregando ? (
          <Box textAlign="center" py={10}><Spinner color="blue.500" size="lg" /></Box>
        ) : dados.length === 0 ? (
          <Box bg="white" rounded="xl" p={8} textAlign="center" shadow="sm">
            <Text color="gray.400">Sem medições no período selecionado.</Text>
          </Box>
        ) : (
          <Box bg="white" rounded="xl" shadow="md" p={4}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dados} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="dia" tick={{ fontSize: 11 }} />
                <YAxis domain={["auto", "auto"]} tick={{ fontSize: 11 }} unit=" mg/dL" width={80} />
                <Tooltip
                  formatter={(v) => [`${v} mg/dL`, "Glicemia"]}
                  labelFormatter={(l) => `Data: ${l}`}
                />
                <ReferenceLine y={limites.hipo} stroke="#FC8181" strokeDasharray="4 4" label={{ value: "Hipo", position: "right", fontSize: 10, fill: "#FC8181" }} />
                <ReferenceLine y={limites.hiper} stroke="#F6AD55" strokeDasharray="4 4" label={{ value: "Hiper", position: "right", fontSize: 10, fill: "#F6AD55" }} />
                <Line
                  type="monotone"
                  dataKey="valor"
                  stroke="#4299E1"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "#4299E1" }}
                  activeDot={{ r: 6 }}
                  name="Glicemia"
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
        )}

        <VStack mt={4} spacing={1} align="start">
          <HStack><Box w={3} h={3} rounded="full" bg="green.400" /><Text fontSize="xs" color="gray.500">Normal: 70–99 mg/dL</Text></HStack>
          <HStack><Box w={3} h={3} rounded="full" bg="yellow.400" /><Text fontSize="xs" color="gray.500">Atenção: 100–125 mg/dL</Text></HStack>
          <HStack><Box w={3} h={3} rounded="full" bg="orange.400" /><Text fontSize="xs" color="gray.500">Elevada: 126–{limites.hiper} mg/dL</Text></HStack>
          <HStack><Box w={3} h={3} rounded="full" bg="red.400" /><Text fontSize="xs" color="gray.500">Hipo/Hiper: fora dos limites configurados</Text></HStack>
        </VStack>
      </Box>
    </Box>
  );
}
