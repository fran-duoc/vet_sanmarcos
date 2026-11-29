import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from './api';
import AuthService from './AuthService';
import ClienteService from './ClienteService';
import ProductoService from './productoService';

describe('Servicios REST con Axios e Interceptor JWT', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('AuthService.login realiza POST al endpoint /api/auth/login', async () => {
    const postSpy = vi.spyOn(axios, 'post').mockResolvedValue({ data: { token: 'jwt.test', rol: 'ROLE_USER' } });
    await AuthService.login('user', 'user123');
    expect(postSpy).toHaveBeenCalledWith('http://localhost:8081/api/auth/login', {
      username: 'user',
      password: 'user123'
    });
  });

  it('ProductoService ejecuta operaciones CRUD contra /api/v1/productos', async () => {
    const getSpy = vi.spyOn(axios, 'get').mockResolvedValue({ data: [] });
    const postSpy = vi.spyOn(axios, 'post').mockResolvedValue({ data: { id: 1 } });
    const putSpy = vi.spyOn(axios, 'put').mockResolvedValue({ data: { id: 1 } });
    const delSpy = vi.spyOn(axios, 'delete').mockResolvedValue({ status: 204 });

    await ProductoService.obtenerTodos();
    await ProductoService.guardar({ nombre: 'Test' });
    await ProductoService.actualizar(1, { nombre: 'Test Edit' });
    await ProductoService.eliminarPorId(1);

    expect(getSpy).toHaveBeenCalledWith('http://localhost:8081/api/v1/productos');
    expect(postSpy).toHaveBeenCalledWith('http://localhost:8081/api/v1/productos', { nombre: 'Test' });
    expect(putSpy).toHaveBeenCalledWith('http://localhost:8081/api/v1/productos/1', { nombre: 'Test Edit' });
    expect(delSpy).toHaveBeenCalledWith('http://localhost:8081/api/v1/productos/1');
  });

  it('ClienteService ejecuta operaciones CRUD contra /api/v1/clientes', async () => {
    const getSpy = vi.spyOn(axios, 'get').mockResolvedValue({ data: [] });
    const postSpy = vi.spyOn(axios, 'post').mockResolvedValue({ data: { id: 1 } });

    await ClienteService.obtenerTodos();
    await ClienteService.guardar({ rut: '12345678-9' });

    expect(getSpy).toHaveBeenCalledWith('http://localhost:8081/api/v1/clientes');
    expect(postSpy).toHaveBeenCalledWith('http://localhost:8081/api/v1/clientes', { rut: '12345678-9' });
  });
});
