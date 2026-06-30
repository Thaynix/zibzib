import CuidadoItem from '../components/CuidadoItem';
import Divider from '../components/Divider';
import { Helmet } from 'react-helmet-async';

import HandWash from '../components/svg/HandWash';
import MachineWashDelicate from '../components/svg/MachineWashDelicate';
import DripDry from '../components/svg/DripDry';
import IronLow from '../components/svg/IronLow';
import DoNotBleach from '../components/svg/DoNotBleach';
import DoNotDryClean from '../components/svg/DoNotDryClean';

export default function RoupasCustomPage() {
    return (
        <>
            <Helmet>
                <title>Cuidados com Roupas Customizadas | ZibZib Brechó</title>

                <meta
                    name="description"
                    content="Aprenda como lavar, secar, passar e armazenar roupas customizadas para preservar a pintura e aumentar sua durabilidade."
                />
            </Helmet>
            <div className="max-w-2xl my-4">
                <fieldset className="flex flex-col items-center gap-4 p-4 mb-8 border-3 border-ube rounded-lg">
                    <legend className="text-3xl font-bold text-ube px-3 mx-auto">
                        ˙⋆✮
                    </legend>
                    <span className="text-4xl font-bold text-center">
                        Customizadas
                    </span>
                    <span className="text-lg italic text-center">
                        by ZibZib Brechó
                    </span>

                    <div className="flex items-center justify-between sm:justify-center sm:gap-6 w-full">
                        <HandWash
                            className="w-12 h-12"
                            title="Lavagem à mão"
                        />
                        <DoNotBleach
                            className="w-12 h-12"
                            title="Não usar alvejante"
                        />
                        <DripDry
                            className=" w-12 h-12"
                            title="Secagem por gotejamento"
                        />
                        <IronLow
                            className="w-12 h-12"
                            title="Passadoria com ferro em temperatura baixa"
                        />
                        <DoNotDryClean
                            className="w-12 h-12"
                            title="Não lavar a seco"
                        />
                    </div>
                </fieldset>
                <h2 className="text-2xl font-bold text-center mb-4">
                    CUIDADOS COM AS ROUPAS CUSTOMIZADAS
                </h2>
                <p className="text-justify sm:text-center mb-2 mx-1">
                    Dicas de cuidados para garantir a durabilidade de roupas com
                    tinta de tecido e acessórios.
                </p>

                <Divider />

                <section className="flex flex-col items-center gap-3">
                    <h3 className="text-2xl font-semibold text-center">
                        Lavagem
                    </h3>
                    <CuidadoItem
                        icon={<HandWash className="w-6 h-6" />}
                        alt="Lavagem à mão"
                        title="Lavagem à mão"
                        description="Prefira lavar suas roupas à mão para evitar danos."
                        items={[
                            'Lavar a mão evita atrito com outras roupas e o tambor de máquinas e tanquinhos.',
                            'Use água fria para lavar as roupas customizadas.',
                        ]}
                    />
                    <CuidadoItem
                        icon={<MachineWashDelicate className="w-6 h-6" />}
                        alt="Lavagem à máquina delicada"
                        title="Lavagem à máquina"
                        description="Lavar peças à máquina exige cuidados especiais."
                        items={[
                            'Prefira usar ciclos delicados.',
                            'Coloque a peça ao avesso para evitar danos.',
                            'Utilize temperaturas baixas durante o ciclo de lavagem.',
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
                        alt="Secagem por gotejamento"
                        title="Secagem"
                        description="Prefira secar suas roupas à sombra e no varal."
                        items={[
                            'Evite torcer a peça para evitar danos.',
                            'Coloque a peça ao avesso no varal.',
                        ]}
                    />
                    <CuidadoItem
                        icon={<IronLow className="w-6 h-6" />}
                        alt="Secagem com ferro em temperatura baixa"
                        title="Passadoria"
                        description="Nunca passe o ferro diretamente sobre a pintura."
                        items={[
                            'Vire a peça ao avesso antes de passar.',
                            'Use temperatura baixa ao passar a peça.',
                        ]}
                    />
                </section>
                <Divider />
                <section className="flex flex-col items-center gap-3">
                    <h3 className="text-2xl font-semibold text-center">
                        Armazenamento
                    </h3>
                    <p className="max-w-xl border-3 border-ube rounded-lg p-4 w-full">
                        Armazene a peça em locais secos, longe da luz solar
                        direta.
                    </p>
                </section>
            </div>
        </>
    );
}
