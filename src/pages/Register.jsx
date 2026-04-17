import {
  Box, Button, FormControl, FormLabel, Heading,
  Input, Text, VStack, useToast, Link as ChakraLink,
} from "@chakra-ui/react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (password.length < 6) {
      toast({ title: "A senha precisa ter pelo menos 6 caracteres.", status: "warning", duration: 3000 });
      return;
    }
    setLoading(true);
    const { error } = await register(email, password);
    if (error) {
      toast({ title: "Erro ao criar conta. Tente outro e-mail.", status: "error", duration: 3000 });
    } else {
      toast({ title: "Conta criada! Verifique seu e-mail para confirmar.", status: "success", duration: 5000 });
      navigate("/login");
    }
    setLoading(false);
  }

  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="blue.50" p={4}>
      <Box bg="white" p={8} rounded="xl" shadow="lg" w="full" maxW="400px">
        <VStack spacing={6} as="form" onSubmit={handleSubmit}>
          <Heading size="lg" color="blue.600">Criar Conta</Heading>
          <FormControl isRequired>
            <FormLabel>E-mail</FormLabel>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Senha</FormLabel>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </FormControl>
          <Button type="submit" colorScheme="blue" w="full" isLoading={loading}>
            Cadastrar
          </Button>
          <Text fontSize="sm">
            Já tem conta?{" "}
            <ChakraLink as={Link} to="/login" color="blue.500">Entrar</ChakraLink>
          </Text>
        </VStack>
      </Box>
    </Box>
  );
}
