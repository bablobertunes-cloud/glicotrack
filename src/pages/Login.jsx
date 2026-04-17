import {
  Box, Button, FormControl, FormLabel, Heading,
  Input, Text, VStack, useToast, Link as ChakraLink,
} from "@chakra-ui/react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const { error } = await login(email, password);
    if (error) {
      toast({ title: "E-mail ou senha incorretos.", status: "error", duration: 3000 });
    } else {
      navigate("/dashboard");
    }
    setLoading(false);
  }

  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="blue.50" p={4}>
      <Box bg="white" p={8} rounded="xl" shadow="lg" w="full" maxW="400px">
        <VStack spacing={6} as="form" onSubmit={handleSubmit}>
          <Heading size="lg" color="blue.600">GlicoTrack</Heading>
          <FormControl isRequired>
            <FormLabel>E-mail</FormLabel>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Senha</FormLabel>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </FormControl>
          <Button type="submit" colorScheme="blue" w="full" isLoading={loading}>
            Entrar
          </Button>
          <Text fontSize="sm">
            Não tem conta?{" "}
            <ChakraLink as={Link} to="/register" color="blue.500">Cadastre-se</ChakraLink>
          </Text>
        </VStack>
      </Box>
    </Box>
  );
}
