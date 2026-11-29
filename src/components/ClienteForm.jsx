import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import Header from './Header';
import Footer from './Footer';
import { itemsMenu } from '../data/itemsMenu';
import ClienteService from '../services/ClienteService';

const ClienteForm = () => {
    const [rut, setRut] = useState('');
    const [primerNombre, setPrimerNombre] = useState('');
    const [segundoNombre, setSegundoNombre] = useState('');
    const [apellidoPaterno, setApellidoPaterno] = useState('');
    const [apellidoMaterno, setApellidoMaterno] = useState('');
    const [telefono, setTelefono] = useState('');
    const [email, setEmail] = useState('');
    const [fechaNac, setFechaNac] = useState('');
    const [calle, setCalle] = useState('');
    const [numero, setNumero] = useState('');
    const [deptoCasa, setDeptoCasa] = useState(false);
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState(null);

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            ClienteService.buscarPorId(id)
                .then(response => {
                    const c = response.data;
                    setRut(c.rut || '');
                    setPrimerNombre(c.primerNombre || '');
                    setSegundoNombre(c.segundoNombre || '');
                    setApellidoPaterno(c.apellidoPaterno || '');
                    setApellidoMaterno(c.apellidoMaterno || '');
                    setTelefono(c.telefono || '');
                    setEmail(c.email || '');
                    setFechaNac(c.fechaNac || '');
                    setCalle(c.calle || '');
                    setNumero(c.numero || '');
                    setDeptoCasa(Boolean(c.deptoCasa));
                })
                .catch(error => {
                    console.error('Error al cargar cliente:', error);
                    setMensaje({ tipo: 'danger', texto: 'Error al cargar los datos del cliente.' });
                });
        }
    }, [id]);

    const validar = () => {
        const nuevosErrores = {};
        if (!rut.trim()) {
            nuevosErrores.rut = 'El RUT es obligatorio.';
        } else if (!/^[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-[0-9kK]$/.test(rut.trim())) {
            nuevosErrores.rut = 'El RUT debe tener el formato 12.345.678-9.';
        }

        if (!primerNombre.trim()) {
            nuevosErrores.primerNombre = 'El primer nombre es obligatorio.';
        }
        if (!apellidoPaterno.trim()) {
            nuevosErrores.apellidoPaterno = 'El apellido paterno es obligatorio.';
        }
        if (!apellidoMaterno.trim()) {
            nuevosErrores.apellidoMaterno = 'El apellido materno es obligatorio.';
        }
        if (!telefono || !/^[0-9]{8,11}$/.test(String(telefono).trim())) {
            nuevosErrores.telefono = 'Ingrese un teléfono válido (8 a 11 dígitos).';
        }
        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            nuevosErrores.email = 'Ingrese un correo electrónico válido.';
        }
        if (!fechaNac) {
            nuevosErrores.fechaNac = 'La fecha de nacimiento es obligatoria.';
        }
        if (!calle.trim()) {
            nuevosErrores.calle = 'La calle es obligatoria.';
        }
        if (!numero || Number(numero) <= 0) {
            nuevosErrores.numero = 'El número de domicilio debe ser mayor a 0.';
        }

        return nuevosErrores;
    };

    const guardarOActualizar = (e) => {
        e.preventDefault();
        const fallas = validar();
        if (Object.keys(fallas).length > 0) {
            setErrores(fallas);
            const mapaIds = {
                rut: 'clienteRut',
                primerNombre: 'clientePrimerNombre',
                apellidoPaterno: 'clienteApellidoPaterno',
                apellidoMaterno: 'clienteApellidoMaterno',
                telefono: 'clienteTelefono',
                email: 'clienteEmail',
                fechaNac: 'clienteFechaNac',
                calle: 'clienteCalle',
                numero: 'clienteNumero'
            };
            const primerCampo = Object.keys(fallas)[0];
            document.getElementById(mapaIds[primerCampo])?.focus();
            return;
        }

        const cliente = {
            rut: rut.trim(),
            primerNombre: primerNombre.trim(),
            segundoNombre: segundoNombre.trim() === '' ? null : segundoNombre.trim(),
            apellidoPaterno: apellidoPaterno.trim(),
            apellidoMaterno: apellidoMaterno.trim(),
            telefono: Number(telefono),
            email: email.trim(),
            fechaNac,
            calle: calle.trim(),
            numero: Number(numero),
            deptoCasa
        };

        if (id) {
            ClienteService.actualizar(id, cliente)
                .then(() => navigate('/clientes'))
                .catch(error => {
                    console.error('Error al actualizar:', error);
                    setMensaje({ tipo: 'danger', texto: 'Error al actualizar el cliente.' });
                });
        } else {
            ClienteService.guardar(cliente)
                .then(() => navigate('/clientes'))
                .catch(error => {
                    console.error('Error al guardar:', error);
                    setMensaje({ tipo: 'danger', texto: 'Error al guardar el cliente.' });
                });
        }
    };

    return (
        <div className="vista-contenedor">
            <Header
                titulo={id ? 'Editar Cliente' : 'Nuevo Cliente'}
                subtitulo="Administración de clientes de Veterinaria San Marcos"
                itemsMenu={itemsMenu}
            />

            <main className="d-flex justify-content-center my-4">
                <section className="w-100" style={{ maxWidth: '650px' }}>
                    <Card className="p-4 shadow-sm border-0">
                        <Card.Body>
                            <h2 className="mb-4 text-center">{id ? 'Editar Cliente' : 'Registrar Nuevo Cliente'}</h2>

                            {mensaje && (
                                <Alert variant={mensaje.tipo} dismissible onClose={() => setMensaje(null)}>
                                    {mensaje.texto}
                                </Alert>
                            )}

                            <Form onSubmit={guardarOActualizar} noValidate>
                                <Form.Group className="mb-3" controlId="clienteRut">
                                    <Form.Label>RUT:</Form.Label>
                                    <Form.Control
                                        type="text"
                                        autoComplete="off"
                                        placeholder="Ej: 12.345.678-9"
                                        value={rut}
                                        onChange={(e) => {
                                            setRut(e.target.value);
                                            if (errores.rut) setErrores(prev => ({ ...prev, rut: null }));
                                        }}
                                        maxLength={12}
                                        isInvalid={!!errores.rut}
                                        required
                                    />
                                    <Form.Control.Feedback type="invalid">{errores.rut}</Form.Control.Feedback>
                                </Form.Group>

                                <div className="row">
                                    <div className="col-md-6">
                                        <Form.Group className="mb-3" controlId="clientePrimerNombre">
                                            <Form.Label>Primer Nombre:</Form.Label>
                                            <Form.Control
                                                type="text"
                                                autoComplete="given-name"
                                                placeholder="Ej: Carlos"
                                                value={primerNombre}
                                                onChange={(e) => {
                                                    setPrimerNombre(e.target.value);
                                                    if (errores.primerNombre) setErrores(prev => ({ ...prev, primerNombre: null }));
                                                }}
                                                isInvalid={!!errores.primerNombre}
                                                required
                                            />
                                            <Form.Control.Feedback type="invalid">{errores.primerNombre}</Form.Control.Feedback>
                                        </Form.Group>
                                    </div>
                                    <div className="col-md-6">
                                        <Form.Group className="mb-3" controlId="clienteSegundoNombre">
                                            <Form.Label>Segundo Nombre (opcional):</Form.Label>
                                            <Form.Control
                                                type="text"
                                                autoComplete="additional-name"
                                                placeholder="Ej: Eduardo"
                                                value={segundoNombre}
                                                onChange={(e) => setSegundoNombre(e.target.value)}
                                            />
                                        </Form.Group>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6">
                                        <Form.Group className="mb-3" controlId="clienteApellidoPaterno">
                                            <Form.Label>Apellido Paterno:</Form.Label>
                                            <Form.Control
                                                type="text"
                                                autoComplete="family-name"
                                                placeholder="Ej: Pérez"
                                                value={apellidoPaterno}
                                                onChange={(e) => {
                                                    setApellidoPaterno(e.target.value);
                                                    if (errores.apellidoPaterno) setErrores(prev => ({ ...prev, apellidoPaterno: null }));
                                                }}
                                                isInvalid={!!errores.apellidoPaterno}
                                                required
                                            />
                                            <Form.Control.Feedback type="invalid">{errores.apellidoPaterno}</Form.Control.Feedback>
                                        </Form.Group>
                                    </div>
                                    <div className="col-md-6">
                                        <Form.Group className="mb-3" controlId="clienteApellidoMaterno">
                                            <Form.Label>Apellido Materno:</Form.Label>
                                            <Form.Control
                                                type="text"
                                                autoComplete="family-name"
                                                placeholder="Ej: González"
                                                value={apellidoMaterno}
                                                onChange={(e) => {
                                                    setApellidoMaterno(e.target.value);
                                                    if (errores.apellidoMaterno) setErrores(prev => ({ ...prev, apellidoMaterno: null }));
                                                }}
                                                isInvalid={!!errores.apellidoMaterno}
                                                required
                                            />
                                            <Form.Control.Feedback type="invalid">{errores.apellidoMaterno}</Form.Control.Feedback>
                                        </Form.Group>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6">
                                        <Form.Group className="mb-3" controlId="clienteTelefono">
                                            <Form.Label>Teléfono:</Form.Label>
                                            <Form.Control
                                                type="tel"
                                                autoComplete="tel"
                                                placeholder="Ej: 987654321"
                                                value={telefono}
                                                onChange={(e) => {
                                                    setTelefono(e.target.value);
                                                    if (errores.telefono) setErrores(prev => ({ ...prev, telefono: null }));
                                                }}
                                                isInvalid={!!errores.telefono}
                                                required
                                            />
                                            <Form.Control.Feedback type="invalid">{errores.telefono}</Form.Control.Feedback>
                                        </Form.Group>
                                    </div>
                                    <div className="col-md-6">
                                        <Form.Group className="mb-3" controlId="clienteEmail">
                                            <Form.Label>Email:</Form.Label>
                                            <Form.Control
                                                type="email"
                                                autoComplete="email"
                                                placeholder="correo@ejemplo.cl"
                                                value={email}
                                                onChange={(e) => {
                                                    setEmail(e.target.value);
                                                    if (errores.email) setErrores(prev => ({ ...prev, email: null }));
                                                }}
                                                isInvalid={!!errores.email}
                                                required
                                            />
                                            <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
                                        </Form.Group>
                                    </div>
                                </div>

                                <Form.Group className="mb-3" controlId="clienteFechaNac">
                                    <Form.Label>Fecha de Nacimiento:</Form.Label>
                                    <Form.Control
                                        type="date"
                                        autoComplete="bday"
                                        value={fechaNac}
                                        onChange={(e) => {
                                            setFechaNac(e.target.value);
                                            if (errores.fechaNac) setErrores(prev => ({ ...prev, fechaNac: null }));
                                        }}
                                        isInvalid={!!errores.fechaNac}
                                        required
                                    />
                                    <Form.Control.Feedback type="invalid">{errores.fechaNac}</Form.Control.Feedback>
                                </Form.Group>

                                <div className="row">
                                    <div className="col-md-8">
                                        <Form.Group className="mb-3" controlId="clienteCalle">
                                            <Form.Label>Calle:</Form.Label>
                                            <Form.Control
                                                type="text"
                                                autoComplete="street-address"
                                                placeholder="Ej: Av. Providencia"
                                                value={calle}
                                                onChange={(e) => {
                                                    setCalle(e.target.value);
                                                    if (errores.calle) setErrores(prev => ({ ...prev, calle: null }));
                                                }}
                                                isInvalid={!!errores.calle}
                                                required
                                            />
                                            <Form.Control.Feedback type="invalid">{errores.calle}</Form.Control.Feedback>
                                        </Form.Group>
                                    </div>
                                    <div className="col-md-4">
                                        <Form.Group className="mb-3" controlId="clienteNumero">
                                            <Form.Label>Número:</Form.Label>
                                            <Form.Control
                                                type="number"
                                                min="1"
                                                placeholder="1234"
                                                value={numero}
                                                onChange={(e) => {
                                                    setNumero(e.target.value);
                                                    if (errores.numero) setErrores(prev => ({ ...prev, numero: null }));
                                                }}
                                                isInvalid={!!errores.numero}
                                                required
                                            />
                                            <Form.Control.Feedback type="invalid">{errores.numero}</Form.Control.Feedback>
                                        </Form.Group>
                                    </div>
                                </div>

                                <Form.Group className="mb-3" controlId="clienteDeptoCasa">
                                    <Form.Check
                                        type="checkbox"
                                        label="¿Es Departamento? (Marcar si es Depto, desmarcar si es Casa)"
                                        checked={deptoCasa}
                                        onChange={(e) => setDeptoCasa(e.target.checked)}
                                    />
                                </Form.Group>

                                <div className="d-flex justify-content-between mt-4">
                                    <Link to="/clientes" className="btn btn-outline-secondary">
                                        Cancelar
                                    </Link>
                                    <Button
                                        type="submit"
                                        style={{
                                            backgroundColor: '#2a9d8f',
                                            borderColor: '#2a9d8f',
                                            fontWeight: 'bold'
                                        }}
                                    >
                                        {id ? 'Actualizar' : 'Guardar'}
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </section>
            </main>

            <Footer anio={2026} empresa="Veterinaria San Marcos" />
        </div>
    );
};

export default ClienteForm;
