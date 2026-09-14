import { MessageCircle, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  buildCartInquiryMessage,
  buildWhatsAppUrl,
  formatPrice,
  getCartItemSubtotal,
  getCartTotalAmount,
  getCartTotalQuantity,
  type CartItem,
} from "@/lib/catalog";

interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CartItem[];
  onIncreaseQuantity: (itemId: string) => void;
  onDecreaseQuantity: (itemId: string) => void;
  onRemoveItem: (itemId: string) => void;
}

const CartSheet = ({
  open,
  onOpenChange,
  items,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
}: CartSheetProps) => {
  const totalAmount = getCartTotalAmount(items);
  const totalQuantity = getCartTotalQuantity(items);
  const whatsappHref = buildWhatsAppUrl(buildCartInquiryMessage(items));

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex h-full w-full flex-col border-border bg-card p-0 sm:max-w-lg">
        <SheetHeader className="space-y-3 border-b border-border px-6 py-6 text-left">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-border bg-background">
              <ShoppingCart className="h-5 w-5 text-primary" />
            </div>
            <div>
              <SheetTitle className="font-heading text-3xl tracking-wide text-foreground">Carrito</SheetTitle>
              <SheetDescription>
                Revisá productos, cantidades y el monto total antes de consultar por WhatsApp.
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background">
              <ShoppingCart className="h-6 w-6 text-primary" />
            </div>
            <p className="font-heading text-3xl text-foreground">Tu carrito está vacío</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Agregá productos desde el catálogo para ver cantidades, precios por producto y el total.
            </p>

            <Button asChild className="mt-6 h-12 w-full tracking-[0.2em] uppercase sm:w-auto">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Consultar por WhatsApp
              </a>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {items.map((item) => (
                <article key={item.id} className="rounded-sm border border-border bg-background p-4">
                  <div className="flex gap-4">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-border bg-secondary">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="h-full w-full object-contain"
                        loading="lazy"
                        width={96}
                        height={96}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-2xl leading-none text-foreground">{item.productName}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.variantName}</p>
                      <p className="text-xs tracking-[0.2em] uppercase text-primary">#{item.variantCode}</p>

                      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <div className="space-y-1 text-sm">
                          <p className="text-muted-foreground">
                            Precio unitario <span className="ml-2 font-semibold text-foreground">{formatPrice(item.unitPrice)}</span>
                          </p>
                          <p className="text-muted-foreground">
                            Subtotal <span className="ml-2 font-semibold text-primary">{formatPrice(getCartItemSubtotal(item))}</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2 self-start lg:self-auto">
                          <Button
                            type="button"
                            size="icon"
                            variant="secondary"
                            className="h-9 w-9"
                            onClick={() => onDecreaseQuantity(item.id)}
                            aria-label={`Quitar una unidad de ${item.variantName}`}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>

                          <span className="min-w-8 text-center text-base font-semibold text-foreground">{item.quantity}</span>

                          <Button
                            type="button"
                            size="icon"
                            className="h-9 w-9"
                            onClick={() => onIncreaseQuantity(item.id)}
                            aria-label={`Agregar una unidad de ${item.variantName}`}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>

                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            className="h-9 w-9"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Eliminar ${item.variantName} del carrito`}
                          >
                            <Trash2 className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="border-t border-border bg-background/70 px-6 py-6">
              <div className="rounded-sm border border-border bg-background p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Productos distintos</span>
                  <span className="font-semibold text-foreground">{items.length}</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Cantidad total</span>
                  <span className="font-semibold text-foreground">{totalQuantity}</span>
                </div>

                <Separator className="my-4" />

                <div className="flex items-center justify-between gap-4">
                  <span className="text-base font-semibold text-foreground">Monto total</span>
                  <span className="font-heading text-3xl text-primary">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              <Button asChild className="mt-4 h-12 w-full tracking-[0.2em] uppercase">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Enviar por WhatsApp
                </a>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSheet;