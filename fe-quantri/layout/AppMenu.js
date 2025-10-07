import React, { useContext } from 'react';
import AppMenuitem from './AppMenuitem';
import { LayoutContext } from './context/layoutcontext';
import { MenuProvider } from './context/menucontext';
import Link from 'next/link';

const AppMenu = () => {
    const { layoutConfig } = useContext(LayoutContext);

   const model = [
    {
        label: 'DASHBOARD',
        items: [
            { label: 'Category', icon: 'pi pi-tags', to: '/category', badge: 'NEW' },   // Danh mục -> tags
            { label: 'Product', icon: 'pi pi-shopping-bag', to: '/product' },          // Sản phẩm -> túi hàng
            { label: 'Review', icon: 'pi pi-comments', to: '/review' },                // Đánh giá -> comments
            { label: 'Discount', icon: 'pi pi-percentage', to: '/discount' },          // Giảm giá -> percentage
            { label: 'User', icon: 'pi pi-users', to: '/user' },                       // Người dùng -> users
            { label: 'Order', icon: 'pi pi-shopping-cart', to: '/order' },             // Đơn hàng -> giỏ hàng
        ],
    },
    {
        label: 'HOME',
        items: [
            { label: 'Home', icon: 'pi pi-home', to: '/category' },                    // Trang chủ -> home
        ],
    },
];


    return (
        <MenuProvider>
            <ul className="layout-menu">
                {model.map((item, i) => (
                    !item.seperator ? (
                        <AppMenuitem item={item} root={true} index={i} key={item.label} />
                    ) : (
                        <li className="menu-separator" key={`separator-${i}`}></li>
                    )
                ))}
            </ul>
        </MenuProvider>
    );
};

export default AppMenu;