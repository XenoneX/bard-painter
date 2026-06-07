/**
 * Bard Painter — слой интеграции для внешних калькуляторов.
 * Единицы: координаты и стороны в сантиметрах, площадь в м², периметр в м.
 */
var BardPainter = (function() {
    function isReady() {
        return typeof param !== 'undefined'
            && typeof param.checkClosing === 'function'
            && param.checkClosing();
    }

    function getWalls() {
        var walls = [];
        var pts = param.points;
        var i;

        for (i = 1; i < pts.length; i++) {
            walls.push({
                index: i,
                lengthCm: pts[i].distance,
                from: { x: pts[i - 1].coordsReal.x, y: pts[i - 1].coordsReal.y },
                to: { x: pts[i].coordsReal.x, y: pts[i].coordsReal.y }
            });
        }

        if (pts.length > 0) {
            walls.push({
                index: pts.length,
                lengthCm: pts[0].distance,
                from: { x: pts[pts.length - 1].coordsReal.x, y: pts[pts.length - 1].coordsReal.y },
                to: { x: pts[0].coordsReal.x, y: pts[0].coordsReal.y }
            });
        }

        return walls;
    }

    return {
        isReady: isReady,

        getRoomData: function() {
            if (!isReady()) {
                return null;
            }

            return {
                points: param.getPoints().map(function(p) {
                    return { x: p.x, y: p.y };
                }),
                walls: getWalls(),
                areaSqM: param.getSquare() / 10000,
                perimeterM: param.getPerimeter() / 100,
                corners: param.getNumberAngles(),
                unit: 'cm'
            };
        },

        exportJson: function() {
            return JSON.stringify(this.getRoomData(), null, 2);
        }
    };
})();
