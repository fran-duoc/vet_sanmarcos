import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';

function FormularioContacto() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const validar = () => {
    const nuevosErrores = {};
    if (!nombre.trim()) {
      nuevosErrores.nombre = 'El nombre es obligatorio.';
    }
    if (!correo.trim()) {
      nuevosErrores.correo = 'El correo electrónico es obligatorio.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      nuevosErrores.correo = 'Ingrese un correo electrónico válido.';
    }
    if (!mensaje.trim()) {
      nuevosErrores.mensaje = 'El mensaje no puede estar vacío.';
    }
    return nuevosErrores;
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    const fallas = validar();
    if (Object.keys(fallas).length > 0) {
      setErrores(fallas);
      const mapaIds = {
        nombre: 'formNombre',
        correo: 'formCorreo',
        mensaje: 'formMensaje'
      };
      const primerCampo = Object.keys(fallas)[0];
      document.getElementById(mapaIds[primerCampo])?.focus();
      return;
    }

    setErrores({});
    setEnviado(true);
    setNombre('');
    setCorreo('');
    setMensaje('');
    setTimeout(() => setEnviado(false), 3000);
  };

  return (
    <section id="contacto" className="seccion my-4">
      <h2>Contacto y Consultas Veterinarias</h2>
      <p>¿Tienes dudas o necesitas agendar una consulta médica para tu mascota? Escríbenos:</p>

      {enviado && (
        <Alert variant="success">¡Tu mensaje ha sido enviado con éxito! Nos comunicaremos a la brevedad.</Alert>
      )}

      <Form onSubmit={manejarEnvio} noValidate>
        <Form.Group className="mb-3" controlId="formNombre">
          <Form.Label>Nombre:</Form.Label>
          <Form.Control
            type="text"
            autoComplete="name"
            placeholder="Ingrese su nombre"
            value={nombre}
            onChange={(e) => {
              setNombre(e.target.value);
              if (errores.nombre) setErrores((prev) => ({ ...prev, nombre: null }));
            }}
            isInvalid={!!errores.nombre}
            required
          />
          <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formCorreo">
          <Form.Label>Correo:</Form.Label>
          <Form.Control
            type="email"
            autoComplete="email"
            placeholder="Ingrese su correo"
            value={correo}
            onChange={(e) => {
              setCorreo(e.target.value);
              if (errores.correo) setErrores((prev) => ({ ...prev, correo: null }));
            }}
            isInvalid={!!errores.correo}
            required
          />
          <Form.Control.Feedback type="invalid">{errores.correo}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formMensaje">
          <Form.Label>Mensaje:</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            placeholder="Escriba su consulta o pedido veterinario"
            value={mensaje}
            onChange={(e) => {
              setMensaje(e.target.value);
              if (errores.mensaje) setErrores((prev) => ({ ...prev, mensaje: null }));
            }}
            isInvalid={!!errores.mensaje}
            required
          />
          <Form.Control.Feedback type="invalid">{errores.mensaje}</Form.Control.Feedback>
        </Form.Group>

        <Button
          type="submit"
          className="w-100"
          style={{
            backgroundColor: '#2a9d8f',
            borderColor: '#2a9d8f',
            fontWeight: 'bold',
            padding: '10px'
          }}
        >
          Enviar mensaje
        </Button>
      </Form>
    </section>
  );
}

export default FormularioContacto;
