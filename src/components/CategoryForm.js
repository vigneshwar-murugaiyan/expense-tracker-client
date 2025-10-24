import React, { useState } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Input,
  Button,
  VStack,
  useToast,
  InputGroup,
  InputLeftElement,
} from '@chakra-ui/react';
import { FiTag } from 'react-icons/fi';

function CategoryForm({ isOpen, onClose, onSubmit }) {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('📌');
  const toast = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast({
        title: 'Error',
        description: 'Category name is required',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    onSubmit({ name, icon });
    setName('');
    setIcon('📌');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Add New Category</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={handleSubmit}>
            <VStack spacing={4} pb={4}>
              <FormControl isRequired>
                <FormLabel>Category Name</FormLabel>
                <InputGroup>
                  <InputLeftElement pointerEvents="none">
                    <FiTag color="gray.500" />
                  </InputLeftElement>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter category name"
                  />
                </InputGroup>
              </FormControl>
              <FormControl>
                <FormLabel>Icon (Emoji)</FormLabel>
                <Input
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  placeholder="Enter emoji icon"
                />
              </FormControl>
              <Button type="submit" colorScheme="teal" w="full">
                Add Category
              </Button>
            </VStack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}

export default CategoryForm;