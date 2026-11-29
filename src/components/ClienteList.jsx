import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Table, Button, Alert } from 'react-bootstrap';
import Header from './Header';
import Footer from './Footer';
import { itemsMenu } from '../data/itemsMenu';
import ClienteService from '../services/ClienteService';

const ClienteList = () => {
    const [clientes, setClientes] = useState([]);
    const [mensaje, setMensaje] = useState(null);

    useEffect(() => {
        cargarClientes();
    }, []);

    const cargarClientes = () => {
        ClienteService.obtenerTodos()
            .then(response => {
                const lista = response.data._embedded?.clienteList || (Array.isArray(response.data) ? response.data : []);
                setClientes(lista);
            })
            .catch(error => {
                console.error('Error al obtener clientes:', error);
                setMensaje({ tipo: 'danger', texto: 'No se pudieron cargar los clientes desde el servidor.' });
            });
    };

    const eliminarCliente = (id) => {
        if (window.confirm('¿Está seguro de eliminar este cliente?')) {
            ClienteService.eliminarPorId(id)
                .then(() => {
                    setMensaje({ tipo: 'success', texto: 'Cliente eliminado exitosamente.' });
                    cargarClientes();
                })
                .catch(error => {
                    console.error('Error al eliminar cliente:', error);
                    setMensaje({ tipo: 'danger', texto: 'Error al eliminar el cliente.' });
                });
        }
    };

    return (
        <div className="vista-contenedor">
            <Header
                titulo="Gestión de Clientes"
                subtitulo="Listado y administración de clientes registrados en Veterinaria San Marcos."
                itemsMenu={itemsMenu}
            />

            <main className="d-flex flex-column align-items-center my-4">
                <section className="seccion w-100" style={{ maxWidth: '950px' }}>
                    <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                        <h2 className="mb-0">Lista de Clientes</h2>
                        <Link to="/clientes/nuevo" className="btn btn-success btn-sm fw-bold">
                            + Agregar Nuevo Cliente
                        </Link>
                    </div>

                    {mensaje && (
                        <Alert variant={mensaje.tipo} dismissible onClose={() => setMensaje(null)}>
                            {mensaje.texto}
                        </Alert>
                    )}

                    <div className="table-responsive">
                        <Table bordered hover className="align-middle bg-white">
                            <thead className="table-light">
                                <tr>
                                    <th>ID</th>
                                    <th>RUT</th>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Teléfono</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {clientes.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center text-muted py-4">
                                            No hay clientes registrados o requiere conexión al backend.
                                        </td>
                                    </tr>
                                ) : (
                                    clientes.map(cliente => (
                                        <tr key={cliente.id}>
                                            <td>{cliente.id}</td>
                                            <td>{cliente.rut}</td>
                                            <td>
                                                {cliente.nombre ||
                                                    `${cliente.primerNombre || ''} ${cliente.apellidoPaterno || ''}`.trim()}
                                            </td>
                                            <td>{cliente.email}</td>
                                            <td>{cliente.telefono}</td>
                                            <td>
                                                <div className="d-flex gap-1">
                                                    <Link to={`/clientes/editar/${cliente.id}`} className="btn btn-warning btn-sm">
                                                        Editar
                                                    </Link>
                                                    <Button
                                                        variant="danger"
                                                        size="sm"
                                                        onClick={() => eliminarCliente(cliente.id)}
                                                    >
                                                        Eliminar
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </Table>
                    </div>
                </section>
            </main>

            <Footer anio={2026} empresa="Veterinaria San Marcos" />
        </div>
    );
};

export default ClienteList;
