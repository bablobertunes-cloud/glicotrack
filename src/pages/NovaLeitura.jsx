import {
  Box, Button, FormControl, FormLabel, Heading, Input,
  Select, Textarea, VStack, HStack, useToast, NumberInput,
  NumberInputField, NumberInputStepper, NumberIncrementStepper,
  NumberDecrementStepper, Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { inserirMedicao } from "../services/medicoes";

const MOMENTOS = [
  { value: "jejum", label: "Em jejum" },
  { value: "pre_refeicao", label: "Antes da refeição" },
  { value: "pos_refeicao", label: "Após a refeição" },
  { value: "antes_dormir", label: "Antes de dormir" },
];

function dataHoraLocal() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

export default function NovaLeitura() {
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    valor: "",
    medido_em: dataHoraLocal(),
    momento_dia: "",
    refeicao: "",
    insulina: "",
    sintomas: "",
  });

  function set(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.valor || Number(form.valor) <= 0) {
      toast({ title: "Informe um valor de glicemia válido.", status: "warning", duration: 3000 });
      return;
    }
    setLoading(true);
    const payload = {
      valor: Number(form.valor),
      medido_em: new Date(form.medido_em).toISOString(),
      momento_dia: form.momento_dia || null,
      refeicao: form.refeicao || null,
      insulina: form.insulina ? Number(form.insulina) : null,
      sintomas: form.sintomas || null,
    };
    const { error } = await inserirMedicao(payload);
    if (error) {
      toast({ title: "Erro ao salvar. Tente novamente.", status: "error", duration: 3000 });
    } else {
      toast({ title: "Medição registrada!", status: "success", duration: 2000 });
      navigate("/dashboard");
    }
    setLoading(false);
  }

  return (
    <Box minH="100vh" bg="blue.50" p={4}>
      <Box bg="white" rounded="xl" shadow="md" maxW="500px" mx="auto" p={6}>
        <HStack mb={6} justify="space-between">
          <Heading size="md" color="blue.600">Nova Medição</Heading>
          <Button size="sm" variant="ghost" onClick={() => navigate("/dashboard")}>Voltar</Button>
        </HStack>

        <VStack spacing={4} as="form" onSubmit={handleSubmit}>
          <FormControl isRequired>
            <FormLabel>Glicemia (mg/dL)</FormLabel>
            <NumberInput min={1} max={999} value={form.valor} onChange={(v) => set("valor", v)}>
              <NumberInputField placeholder="ex: 120" fontSize="xl" fontWeight="bold" />
              <NumberInputStepper>
                <NumberIncrementStepper />
                <NumberDecrementStepper />
              </NumberInputStepper>
            </NumberInput>
          </FormControl>

          <FormControl isRequired>
            <FormLabel>Data e horário</FormLabel>
            <Input
              type="datetime-local"
              value={form.medido_em}
              onChange={(e) => set("medido_em", e.target.value)}
            />
          </FormControl>

          <FormControl>
            <FormLabel>Momento do dia <Text as="span" color="gray.400" fontSize="sm">(opcional)</Text></FormLabel>
            <Select
              placeholder="Selecione..."
              value={form.momento_dia}
              onChange={(e) => set("momento_dia", e.target.value)}
            >
              {MOMENTOS.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </Select>
          </FormControl>

          <FormControl>
            <FormLabel>O que comeu <Text as="span" color="gray.400" fontSize="sm">(opcional)</Text></FormLabel>
            <Textarea
              placeholder="ex: arroz, feijão, frango grelhado..."
              value={form.refeicao}
              onChange={(e) => set("refeicao", e.target.value)}
              rows={2}
            />
          </FormControl>

          <FormControl>
            <FormLabel>Insulina (unidades) <Text as="span" color="gray.400" fontSize="sm">(opcional)</Text></FormLabel>
            <NumberInput min={0} max={200} value={form.insulina} onChange={(v) => set("insulina", v)}>
              <NumberInputField placeholder="ex: 10" />
              <NumberInputStepper>
                <NumberIncrementStepper />
                <NumberDecrementStepper />
              </NumberInputStepper>
            </NumberInput>
          </FormControl>

          <FormControl>
            <FormLabel>Sintomas <Text as="span" color="gray.400" fontSize="sm">(opcional)</Text></FormLabel>
            <Textarea
              placeholder="ex: tontura, fraqueza, suor frio..."
              value={form.sintomas}
              onChange={(e) => set("sintomas", e.target.value)}
              rows={2}
            />
          </FormControl>

          <Button type="submit" colorScheme="blue" w="full" size="lg" isLoading={loading}>
            Salvar Medição
          </Button>
        </VStack>
      </Box>
    </Box>
  );
}
