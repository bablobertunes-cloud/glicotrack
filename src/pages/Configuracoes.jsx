import {
  Box, Button, FormControl, FormLabel, Heading, HStack,
  NumberInput, NumberInputField, NumberInputStepper,
  NumberIncrementStepper, NumberDecrementStepper,
  Text, VStack, useToast, Divider,
} from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLimites } from "../hooks/useLimites";

export default function Configuracoes() {
  const navigate = useNavigate();
  const toast = useToast();
  const { limites, salvar } = useLimites();
  const [hipo, setHipo] = useState(String(limites.hipo));
  const [hiper, setHiper] = useState(String(limites.hiper));

  function handleSalvar() {
    const h1 = Number(hipo);
    const h2 = Number(hiper);
    if (h1 >= h2) {
      toast({ title: "O limite de hipoglicemia deve ser menor que o de hiperglicemia.", status: "warning", duration: 3000 });
      return;
    }
    salvar({ hipo: h1, hiper: h2 });
    toast({ title: "Configurações salvas!", status: "success", duration: 2000 });
    navigate("/dashboard");
  }

  return (
    <Box minH="100vh" bg="blue.50" p={4}>
      <Box bg="white" rounded="xl" shadow="md" maxW="400px" mx="auto" p={6}>
        <HStack justify="space-between" mb={6}>
          <Heading size="md" color="blue.600">Configurações</Heading>
          <Button size="sm" variant="ghost" onClick={() => navigate("/dashboard")}>Voltar</Button>
        </HStack>

        <VStack spacing={5}>
          <Text fontSize="sm" color="gray.500" w="full">
            Defina os limites de alerta para glicemia alta e baixa.
            Os alertas aparecem na listagem e no dashboard.
          </Text>

          <Divider />

          <FormControl>
            <FormLabel>Hipoglicemia — alerta abaixo de (mg/dL)</FormLabel>
            <NumberInput min={40} max={150} value={hipo} onChange={setHipo}>
              <NumberInputField />
              <NumberInputStepper>
                <NumberIncrementStepper />
                <NumberDecrementStepper />
              </NumberInputStepper>
            </NumberInput>
            <Text fontSize="xs" color="gray.400" mt={1}>Recomendado: 70 mg/dL (SBD)</Text>
          </FormControl>

          <FormControl>
            <FormLabel>Hiperglicemia — alerta acima de (mg/dL)</FormLabel>
            <NumberInput min={120} max={400} value={hiper} onChange={setHiper}>
              <NumberInputField />
              <NumberInputStepper>
                <NumberIncrementStepper />
                <NumberDecrementStepper />
              </NumberInputStepper>
            </NumberInput>
            <Text fontSize="xs" color="gray.400" mt={1}>Recomendado: 180 mg/dL (SBD)</Text>
          </FormControl>

          <Button colorScheme="blue" w="full" onClick={handleSalvar}>Salvar</Button>
        </VStack>
      </Box>
    </Box>
  );
}
