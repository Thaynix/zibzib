import CuidadoItem from '../components/CuidadoItem';
import Divider from '../components/Divider';
import { Helmet } from 'react-helmet-async';

import MachineWashDelicate from '../components/svg/MachineWashDelicate';
import DripDry from '../components/svg/DripDry';
import IronLow from '../components/svg/IronLow';
import DoNotBleach from '../components/svg/DoNotBleach';
import DoNotDryClean from '../components/svg/DoNotDryClean';

export default function RoupasPage() {
    return (
        <>
            <Helmet>
                <title>Cuidados com Roupas | ZibZib Brechó</title>

                <meta
                    name="description"
                    content="Aprenda como lavar, secar, passar e armazenar suas roupas para aumentar sua durabilidade e conservar a qualidade dos tecidos."
                />
            </Helmet>

            <div className="max-w-2xl my-4">
                <fieldset className="flex flex-col items-center gap-4 p-4 mb-8 border-3 border-ube rounded-lg">
                    <legend className="text-3xl font-bold text-ube px-3 mx-auto">
                        ˙⋆✮
                    </legend>

                    <span className="text-4xl font-bold text-center">
                        Roupas
                    </span>

                    <span className="text-lg italic text-center">
                        by ZibZib Brechó
                    </span>

                    <div className="flex items-center justify-between sm:justify-center sm:gap-6 w-full">
                        <MachineWashDelicate
                            className="w-12 h-12"
                            title="Lavagem delicada"
                        />
                        <DoNotBleach
                            className="w-12 h-12"
                            title="Não usar alvejante"
                        />
                        <DripDry
                            className="w-12 h-12"
                            title="Secagem por gotejamento"
                        />
                        <IronLow
                            className="w-12 h-12"
                            title="Passadoria em temperatura baixa"
                        />
                        <DoNotDryClean
                            className="w-12 h-12"
                            title="Não lavar a seco"
                        />
                    </div>
                </fieldset>

                <h2 className="text-2xl font-bold text-center mb-4">
                    CUIDADOS COM AS ROUPAS
                </h2>

                <p className="text-justify sm:text-center mb-2 mx-1">
                    Cuidados simples ajudam a preservar a qualidade do tecido, a
                    cor e o caimento das suas roupas por muito mais tempo.
                </p>

                <Divider />

                <section className="flex flex-col items-center gap-3">
                    <h3 className="text-2xl font-semibold text-center">
                        Lavagem
                    </h3>

                    <CuidadoItem
                        icon={<MachineWashDelicate className="w-6 h-6" />}
                        title="Lavagem"
                        description="Siga sempre as instruções da etiqueta da peça."
                        items={[
                            'Separe roupas claras, escuras e coloridas.',
                            'Prefira ciclos delicados para tecidos sensíveis.',
                            'Utilize sabão neutro quando possível.',
                            'Evite excesso de sabão e amaciante.',
                        ]}
                    />

                    <CuidadoItem
                        icon={<DoNotBleach className="w-6 h-6" />}
                        title="Alvejantes"
                        description="O uso incorreto pode danificar o tecido."
                        items={[
                            'Não utilize alvejantes com cloro em tecidos coloridos.',
                            'Use apenas produtos indicados para cada tipo de roupa.',
                        ]}
                    />
                </section>

                <Divider />

                <section className="flex flex-col items-center gap-3">
                    <h3 className="text-2xl font-semibold text-center">
                        Secagem e Passadoria
                    </h3>

                    <CuidadoItem
                        icon={<DripDry className="w-6 h-6" />}
                        title="Secagem"
                        description="A secagem correta aumenta a vida útil da peça."
                        items={[
                            'Prefira secar à sombra.',
                            'Evite exposição prolongada ao sol.',
                            'Pendure a roupa sem deformar o tecido.',
                        ]}
                    />

                    <CuidadoItem
                        icon={<IronLow className="w-6 h-6" />}
                        title="Passadoria"
                        description="Utilize a temperatura indicada para cada tecido."
                        items={[
                            'Passe roupas delicadas em temperatura baixa.',
                            'Evite deixar o ferro parado sobre o tecido.',
                        ]}
                    />
                </section>

                <Divider />

                <section className="flex flex-col items-center gap-3">
                    <h3 className="text-2xl font-semibold text-center">
                        Armazenamento
                    </h3>

                    <p className="max-w-xl border-3 border-ube rounded-lg p-4 w-full">
                        Guarde as roupas limpas e completamente secas em local
                        arejado, como em gavetas e armários. Utilize cabides
                        adequados ou dobre as peças para evitar deformações e
                        marcas permanentes.
                    </p>
                </section>
            </div>
        </>
    );
}
