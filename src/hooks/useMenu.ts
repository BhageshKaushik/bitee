import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../api/supabase';
import { useAuth } from './useAuth';
import { Menu, MenuItem } from '../types';

export const useMenu = () => {
  const { user } = useAuth();
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMenus = useCallback(async () => {
    if (!user || user.role !== 'provider') {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase
        .from('menus')
        .select(`
          id,
          provider_id,
          meal_date,
          meal_period,
          status,
          created_at,
          menu_items (
            id,
            menu_id,
            food_item_name,
            estimated_quantity,
            unit,
            nutritional_info,
            allergens,
            image_url
          )
        `)
        .eq('provider_id', user.id)
        .order('meal_date', { ascending: false });

      if (error) throw error;

      // Explicitly map snake_case from DB to camelCase for the frontend
      const formattedMenus: Menu[] = data.map(menu => ({
        id: menu.id,
        providerId: menu.provider_id,
        mealDate: menu.meal_date,
        mealPeriod: menu.meal_period,
        status: menu.status,
        createdAt: menu.created_at,
        items: menu.menu_items.map((item: any): MenuItem => ({
            id: item.id,
            menuId: item.menu_id,
            foodItemName: item.food_item_name,
            estimatedQuantity: item.estimated_quantity,
            unit: item.unit,
            nutritionalInfo: item.nutritional_info,
            allergens: item.allergens,
            imageUrl: item.image_url,
        })),
      }));

      setMenus(formattedMenus);
    } catch (err: any) {
      setError(err.message);
      console.error("Error fetching menus:", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchMenus();
  }, [fetchMenus]);

  const addMenu = async (
    menuData: Omit<Menu, 'id' | 'providerId' | 'createdAt' | 'items'>,
    itemsData: Omit<MenuItem, 'id' | 'menuId'>[]
  ): Promise<Menu | null> => {
    if (!user || user.role !== 'provider') {
      setError("Only providers can add menus.");
      return null;
    }

    setLoading(true);
    try {
      // 1. Insert the menu
      const { data: newMenu, error: menuError } = await supabase
        .from('menus')
        .insert({
          provider_id: user.id,
          meal_date: menuData.mealDate,
          meal_period: menuData.mealPeriod,
          status: menuData.status,
        })
        .select()
        .single();

      if (menuError) throw menuError;

      // 2. Prepare and insert menu items
      const itemsToInsert = itemsData.map(item => ({
        menu_id: newMenu.id,
        food_item_name: item.foodItemName,
        estimated_quantity: item.estimatedQuantity,
        unit: item.unit,
        nutritional_info: item.nutritionalInfo,
        allergens: item.allergens,
        image_url: item.imageUrl,
      }));

      const { data: newItems, error: itemsError } = await supabase
        .from('menu_items')
        .insert(itemsToInsert)
        .select();

      if (itemsError) {
        // Rollback menu creation if items fail
        await supabase.from('menus').delete().eq('id', newMenu.id);
        throw itemsError;
      }
      
      const createdMenu: Menu = {
          id: newMenu.id,
          providerId: newMenu.provider_id,
          createdAt: newMenu.created_at,
          mealDate: newMenu.meal_date,
          mealPeriod: newMenu.meal_period,
          status: newMenu.status,
          items: newItems.map((item: any): MenuItem => ({
            id: item.id,
            menuId: item.menu_id,
            foodItemName: item.food_item_name,
            estimatedQuantity: item.estimated_quantity,
            unit: item.unit,
            nutritionalInfo: item.nutritional_info,
            allergens: item.allergens,
            imageUrl: item.image_url,
          })),
      };

      setMenus(prev => [createdMenu, ...prev].sort((a, b) => new Date(b.mealDate).getTime() - new Date(a.mealDate).getTime()));
      return createdMenu;
    } catch (err: any) {
      setError(err.message);
      console.error("Error adding menu:", err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { menus, loading, error, addMenu, refetch: fetchMenus };
};
