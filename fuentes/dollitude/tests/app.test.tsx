import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../src/App';
import { createInitialState } from '../src/state/game';
import { GameProvider } from '../src/state/store';

async function start() {
  const user = userEvent.setup();
  render(
    <GameProvider initial={createInitialState()}>
      <App />
    </GameProvider>,
  );
  await user.click(screen.getByRole('button', { name: /JUGAR/ }));
  return user;
}

describe('flujo del juego', () => {
  it('la pantalla principal da acceso a todas las secciones', async () => {
    await start();
    for (const name of ['Vestidor', 'Maquillaje', 'Compras', 'Personajes', 'Favoritos', 'Configuración']) {
      expect(screen.getByRole('button', { name: new RegExp(name) })).toBeInTheDocument();
    }
  });

  it('vestidor: tocar una prenda la pone y guardar un favorito', async () => {
    const user = await start();
    await user.click(screen.getByRole('button', { name: 'Vestidor' }));
    const card = screen.getByRole('button', { name: 'Cami Heart Candy' });
    expect(card).toHaveAttribute('aria-pressed', 'false');
    fireEvent.pointerDown(card, { button: 0, clientX: 10, clientY: 10, pointerType: 'mouse' });
    fireEvent.pointerUp(card, { button: 0, clientX: 10, clientY: 10, pointerType: 'mouse' });
    expect(screen.getByRole('button', { name: 'Cami Heart Candy' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: 'Guardar look favorito' }));
    await user.type(screen.getByLabelText('Nombre del look'), 'Mi look test');
    await user.click(screen.getByRole('button', { name: /Guardar$/ }));
    await user.click(screen.getByRole('button', { name: 'Volver al inicio' }));
    await user.click(screen.getByRole('button', { name: /Favoritos/ }));
    expect(screen.getByText('Mi look test')).toBeInTheDocument();
  });

  it('compras: probador, carrito, confirmación e inventario', async () => {
    const user = await start();
    await user.click(screen.getByRole('button', { name: 'Compras' }));
    await user.click(screen.getByRole('button', { name: /Fashion Boutique/ }));
    await user.click(screen.getByRole('button', { name: /Mini Disco Glitter/ }));
    await user.click(screen.getByRole('button', { name: /Añadir al carrito/ }));
    await user.click(screen.getByRole('button', { name: /Carrito \(1\)/ }));
    const drawer = screen.getByRole('complementary', { name: 'Carrito' });
    await user.click(within(drawer).getByRole('button', { name: 'Comprar' }));
    await user.click(screen.getByRole('button', { name: 'Confirmar' }));
    expect(screen.getByText(/ya está en tu inventario/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Ir al vestidor' }));
    await user.click(screen.getByRole('button', { name: 'Vestidos' }));
    expect(screen.getByRole('button', { name: 'Mini Disco Glitter' })).toBeInTheDocument();
  });

  it('Beauty Studio: el probador muestra las manos con esmaltes y el rostro con maquillaje facial', async () => {
    const user = await start();
    await user.click(screen.getByRole('button', { name: 'Compras' }));
    await user.click(screen.getByRole('button', { name: /Beauty Studio/ }));
    const probador = () => document.querySelector('.fitting svg')?.getAttribute('viewBox');
    await user.click(screen.getByRole('button', { name: /Esmalte Rosa Barbie/ }));
    expect(probador()).toBe('60 584 116 116');
    await user.click(screen.getByRole('button', { name: /Labial Bubblegum/ }));
    expect(probador()).toBe('78 70 244 280');
    await user.click(screen.getByRole('button', { name: /Estrellitas/ }));
    expect(probador()).toBe('60 584 116 116');
  });

  it('maquillaje: elegir aplica, tocar la zona intensifica, deshacer y limpiar con confirmación (1.1.2)', async () => {
    const user = await start();
    await user.click(screen.getByRole('button', { name: 'Maquillaje' }));
    // Limpiar todo pide confirmación; Cancelar no borra nada
    expect(screen.getByRole('slider')).not.toBeDisabled();
    await user.click(screen.getByRole('button', { name: /Limpiar todo/ }));
    expect(screen.getByRole('dialog', { name: '¿Quitar todo el maquillaje?' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('slider')).not.toBeDisabled();
    await user.click(screen.getByRole('button', { name: /Limpiar todo/ }));
    await user.click(screen.getByRole('button', { name: 'Quitar todo' }));
    expect(screen.getByRole('slider')).toBeDisabled();
    // elegir el producto ya lo aplica
    await user.click(screen.getByRole('button', { name: /Labial Cereza/ }));
    expect(screen.getByRole('slider')).not.toBeDisabled();
    expect(screen.getByRole('slider')).toHaveValue('55');
    // tocar los labios lo intensifica
    const lips = document.querySelector('[data-zone="lips"] path, [data-zone="lips"] ellipse')!;
    act(() => {
      fireEvent.pointerDown(lips, { button: 0, clientX: 5, clientY: 5 });
    });
    expect(screen.getByRole('slider')).toHaveValue('70');
    // cambiar de labial conserva la intensidad
    await user.click(screen.getByRole('button', { name: /Labial Bubblegum/ }));
    expect(screen.getByRole('slider')).toHaveValue('70');
    await user.click(screen.getByRole('button', { name: /Deshacer/ }));
    await user.click(screen.getByRole('button', { name: /Deshacer/ }));
    expect(screen.getByRole('slider')).toHaveValue('55');
    await user.click(screen.getByRole('button', { name: /Deshacer/ }));
    expect(screen.getByRole('slider')).toBeDisabled();
    // y Deshacer recupera lo que quitó Limpiar todo
    await user.click(screen.getByRole('button', { name: /Deshacer/ }));
    expect(screen.getByRole('slider')).not.toBeDisabled();
  });
});
