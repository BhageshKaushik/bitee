import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/forms/Select';
import TextArea from '../../../components/forms/TextArea';
import { useMenu } from '../../../hooks/useMenu';
import { MEAL_PERIODS, UNITS, ALLERGENS } from '../../../constants';
import { Menu, MenuItem } from '../../../types';

interface AddMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const mealPeriodOptions = Object.values(MEAL_PERIODS).map(p => ({ value: p, label: p.charAt(0).toUpperCase() + p.slice(1) }));
const unitOptions = Object.values(UNITS).map(u => ({ value: u, label: u }));
const allergenOptions = Object.values(ALLERGENS).map(a => ({ value: a, label: a }));

const AddMenuModal: React.FC<AddMenuModalProps> = ({ isOpen, onClose }) => {
  const { addMenu, loading } = useMenu();
  
  const [mealDate, setMealDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [mealPeriod, setMealPeriod] = useState(MEAL_PERIODS.LUNCH);
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [items, setItems] = useState<Partial<Omit<MenuItem, 'id' | 'menuId'>>[]>([
    { foodItemName: '', estimatedQuantity: 1, unit: 'portions' }
  ]);

  const handleItemChange = (index: number, field: keyof MenuItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const addItem = () => {
    setItems([...items, { foodItemName: '', estimatedQuantity: 1, unit: 'portions' }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const menuData = { mealDate, mealPeriod, status };
    const itemsData = items.filter(item => item.foodItemName).map(item => ({
        foodItemName: item.foodItemName || '',
        estimatedQuantity: Number(item.estimatedQuantity) || 0,
        unit: item.unit || 'portions',
        nutritionalInfo: {},
        allergens: [],
        imageUrl: '',
    })) as Omit<MenuItem, 'id' | 'menuId'>[];

    if (itemsData.length === 0) {
        alert("Please add at least one menu item.");
        return;
    }

    const result = await addMenu(menuData, itemsData);
    if (result) {
      onClose();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Menu" size="lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            label="Meal Date" 
            type="date" 
            value={mealDate} 
            onChange={e => setMealDate(e.target.value)} 
            required 
          />
          <Select 
            label="Meal Period" 
            options={mealPeriodOptions} 
            value={mealPeriod} 
            onChange={value => setMealPeriod(value as any)} 
            required 
          />
        </div>

        <div className="space-y-4">
            <h3 className="text-md font-medium text-gray-800 border-b pb-2">Menu Items</h3>
            {items.map((item, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3 relative">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="md:col-span-2">
                            <Input 
                                label={`Item ${index + 1} Name`}
                                placeholder="e.g., Vegetable Curry"
                                value={item.foodItemName}
                                onChange={e => handleItemChange(index, 'foodItemName', e.target.value)}
                                required
                            />
                        </div>
                        <Input
                            label="Quantity"
                            type="number"
                            value={item.estimatedQuantity}
                            onChange={e => handleItemChange(index, 'estimatedQuantity', e.target.value)}
                            required
                            min="1"
                        />
                    </div>
                    <Select
                        label="Unit"
                        options={unitOptions}
                        value={item.unit}
                        onChange={value => handleItemChange(index, 'unit', value)}
                    />
                    {items.length > 1 && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(index)}
                            className="absolute top-2 right-2 text-error-500 hover:bg-error-50"
                        >
                            <Trash2 size={16} />
                        </Button>
                    )}
                </div>
            ))}
            <Button type="button" variant="outline" onClick={addItem} leftIcon={<Plus size={16} />}>
                Add Another Item
            </Button>
        </div>

        <div className="flex justify-end space-x-3 pt-6 border-t">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={loading} onClick={() => setStatus('draft')}>Save as Draft</Button>
          <Button type="submit" loading={loading} variant="primary" onClick={() => setStatus('published')}>Publish Menu</Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddMenuModal;
