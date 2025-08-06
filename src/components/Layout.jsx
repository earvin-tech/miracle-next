import Header from './Header';
import Footer from './Footer';

export default function({ children }) {
    return (
        <>
            <Header />
            <main classname='pt-20'>{children}</main>
            <Footer />
        </>
    );
}