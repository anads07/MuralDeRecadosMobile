import React, { useState, useEffect } from 'react';
import {View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, } from 'react-native';

const corModalMap = {
  'recadoroxo': { fundo: '#d2c7ff', botao: '#6b1fad' },
  'recadoazul': { fundo: '#bdd7ff', botao: '#264fa6' },
  'recadoverde': { fundo: '#b1cbb4', botao: '#5e714b' },
  'recadorosa': { fundo: '#f7cdd0', botao: '#e61f93' },
};

const coresDisponiveis = Object.keys(corModalMap);

export default function AdicionarRecadoModal({ isVisible, onClose, onAddSuccess, apiUrl }) {
  const [autor, setAutor] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [corModal, setCorModal] = useState({});

  useEffect(() => {
    if (isVisible) {
      const corAleatoria = coresDisponiveis[Math.floor(Math.random() * coresDisponiveis.length)];
      setCorModal(corModalMap[corAleatoria]);
    }
  }, [isVisible]);

  const handleAddRecado = async () => {
    if (!autor || !mensagem) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ autor, mensagem }),
      });

      if (!response.ok) {
        throw new Error(`Erro ao enviar o recado: ${response.status}`);
      }

      const novoRecado = await response.json();
      alert('Recado adicionado com sucesso!');
      onClose();
      onAddSuccess();
    } catch (error) {
      console.error('Erro ao adicionar recado:', error);
      alert('Ocorreu um erro ao adicionar o recado. Tente novamente.');
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.centeredView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={[styles.modalView, { backgroundColor: corModal.fundo }]}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>X</Text>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>NOVO RECADO</Text>
          <Text style={styles.label}>Seu nome:</Text>
          <TextInput
            style={styles.input}
            onChangeText={setAutor}
            value={autor}
          />
          <Text style={styles.label}>Mensagem:</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            onChangeText={setMensagem}
            value={mensagem}
            multiline
          />
          <TouchableOpacity
            style={[styles.addButton, { backgroundColor: corModal.botao }]}
            onPress={handleAddRecado}
          >
            <Text style={styles.addButtonText}>ADICIONAR AO MURAL</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    width: '90%',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 25,
    height: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#000',
  },
  modalTitle: {
    fontFamily: 'TANHEADLINE',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontFamily: 'IndieFlower',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  input: {
    fontFamily: 'IndieFlower',
    fontWeight: 'bold',
    borderWidth: 1,
    fontSize: 18,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
    fontWeight: 'bold',
  },
  addButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    fontFamily: 'TANHEADLINE',
    color: '#fff',
  },
});
