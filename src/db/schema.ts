
import { Many, relations } from "drizzle-orm";
import { integer, timestamp } from "drizzle-orm/pg-core";
import { pgTable, text, uuid } from "drizzle-orm/pg-core";

// nome 
export const userTable = pgTable("user", {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
})

// categorias 
export const categoryTable = pgTable("category", {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    slug: text().notNull(), // vai trazer o nome do pruduto para melhor pesquisa no google
    createdAt: timestamp("created_at").notNull().defaultNow(),
})


export const categoryRelations = relations(categoryTable, ({many}) => {
    return {
        products: many(categoryTable),
    }
})


// prdutos 
export const productTable = pgTable("product", {
    id: uuid().primaryKey().defaultRandom(),
    categoryId: uuid("category_id").notNull().references(() => categoryTable.id),
    name: text().notNull(),
    slug: text().notNull(), // vai trazer o nome do pruduto para melhor pesquisa no google
    description: text().notNull(),
    createdAt: timestamp().notNull().defaultNow(),
})


export const productRelations = relations(productTable, ({ one, many}) => {
    return {
        category: one(productTable, {
            fields: [productTable.categoryId],
            references: [productTable.id],
        }),
        variants: many(productVariantTable),
    }
})



// variantes de produtos 
export const productVariantTable = pgTable("product_variant" , {
    id: uuid().primaryKey().defaultRandom(),
    productId: uuid("product_id").notNull().references(() => productTable.id),
    name: text().notNull(),
    slug: text().notNull(), // vai trazer o nome do pruduto para melhor pesquisa no google
    color: text().notNull(),
    priceInCents: integer("price-in-cents").notNull(),
    imageUrl: text("image_url").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
})


export const productVariantRelations = relations(productVariantTable, ({ one }) => {
    return {
        product: one(productVariantTable, {
            fields: [productVariantTable.productId],
            references: [productVariantTable.id],
        }),
      
    }
})



