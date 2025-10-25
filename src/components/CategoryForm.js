import React, { useState, useEffect } from 'react';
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
  SimpleGrid,
  Box,
  Radio,
  RadioGroup,
} from '@chakra-ui/react';
import { FiTag } from 'react-icons/fi';

function CategoryForm({ isOpen, onClose, onSubmit }) {
  const [formState, setFormState] = useState({
    name: '',
    icon: '🏠',
    color: 'blue'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();

  const commonEmojis = ['📝', '🏠', '🚗', '🍔', '🎮', '🛍️', '💡', '🏥', '✈️', '📚', '🎵', '💼', '🏋️', '🎨'];
  const colorOptions = ['blue', 'red', 'green', 'purple', 'orange', 'pink', 'teal', 'cyan', 'yellow'];

  const resetForm = () => {
    setFormState({
      name: '',
      icon: '🏠',
      color: 'blue'
    });
    setIsSubmitting(false);
  };

  // Reset form when modal is closed
  useEffect(() => {
    if (!isOpen) {
      resetForm();
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formState.name.trim()) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await onSubmit({
        name: formState.name.trim(),
        icon: formState.icon,
        color: formState.color
      });
      
      if (result) {
        toast({
          title: 'Success',
          description: 'Category created successfully',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
        resetForm();
        onClose();
      }
    } catch (error) {
      console.error('Category creation error:', error);
      toast({
        title: 'Error',
        description: error?.response?.data?.message || 'Error creating category',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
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
                    value={formState.name}
                    onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter category name"
                    isDisabled={isSubmitting}
                  />
                </InputGroup>
              </FormControl>
              <FormControl>
                <FormLabel>Select Icon</FormLabel>
                <SimpleGrid columns={7} spacing={2} mb={4}>
                  {commonEmojis.map((emoji) => (
                    <Box
                      key={emoji}
                      p={2}
                      cursor="pointer"
                      bg={formState.icon === emoji ? 'gray.100' : 'transparent'}
                      borderRadius="md"
                      onClick={() => setFormState(prev => ({ ...prev, icon: emoji }))}
                      disabled={isSubmitting}
                      _hover={{ bg: 'gray.50' }}
                      textAlign="center"
                    >
                      {emoji}
                    </Box>
                  ))}
                </SimpleGrid>
              </FormControl>
              <FormControl>
                <FormLabel>Select Color</FormLabel>
                <RadioGroup 
                  value={formState.color} 
                  onChange={(color) => setFormState(prev => ({ ...prev, color }))}
                  isDisabled={isSubmitting}
                >
                  <SimpleGrid columns={3} spacing={4}>
                    {colorOptions.map((colorOption) => (
                      <Radio key={colorOption} value={colorOption}>
                        <Box w={4} h={4} bg={`${colorOption}.400`} borderRadius="full" display="inline-block" mr={2} />
                        {colorOption}
                      </Radio>
                    ))}
                  </SimpleGrid>
                </RadioGroup>
              </FormControl>
              <Button 
                type="submit" 
                colorScheme={formState.color} 
                w="full" 
                isLoading={isSubmitting}
                loadingText="Creating..."
                disabled={!formState.name.trim() || isSubmitting}
              >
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